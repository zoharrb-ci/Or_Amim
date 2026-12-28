import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import { ADMIN_BOOTSTRAP_EMAIL } from '../data/content';
import type { PlaceId, UniversalIdeaId } from '../data/contentMatrixTypes';
import {
  checkAdminMarker,
  db,
  handleFirestoreError,
  isFirebaseReady,
} from '../firebase';
import { OperationType, type CommunityId, type LanguageCode } from '../types';
import {
  ALL_CONTENT_TYPES,
  BACKOFFICE_LIMITS,
  isValidBackofficeEmail,
  isValidLanguageCode,
  normalizeEmail,
  normalizeEmailKey,
  parseBackofficeRole,
  sanitizeBackofficeId,
  sanitizeFieldMap,
  type BackofficeContentType,
  type BackofficeLanguage,
  type BackofficeRole,
  type ContentDraft,
  type DraftStatus,
  type EditorialFieldMap,
  type EditorAccessState,
  type EditorInvite,
  type EditorProfile,
  type EditorRequest,
  type EditorStatus,
  type PublishedContentItem,
} from './types';

function toMillis(val: unknown): number {
  if (
    val &&
    typeof val === 'object' &&
    'toMillis' in val &&
    typeof (val as Timestamp).toMillis === 'function'
  ) {
    return (val as Timestamp).toMillis();
  }
  if (typeof val === 'number') return val;
  return Date.now();
}

function clampDisplayName(name: string | null | undefined, fallback = 'Editor'): string {
  const clean = (name ?? '').trim();
  return (clean || fallback).slice(0, BACKOFFICE_LIMITS.DISPLAY_NAME_MAX);
}

function sanitizeLangList(langs: string[]): string[] {
  const unique = Array.from(
    new Set(
      langs
        .map((l) => l.trim().toLowerCase())
        .filter((l) => isValidLanguageCode(l)),
    ),
  ).slice(0, BACKOFFICE_LIMITS.MAX_LANGUAGES);
  return unique.length > 0 ? unique : ['en'];
}

function sanitizeContentTypeList(types: BackofficeContentType[]): BackofficeContentType[] {
  const unique = Array.from(
    new Set(types.filter((t) => (ALL_CONTENT_TYPES as readonly string[]).includes(t))),
  ).slice(0, BACKOFFICE_LIMITS.MAX_CONTENT_TYPES);
  return unique.length > 0 ? unique : ['concept'];
}

function sanitizeIdeasList(ideas: UniversalIdeaId[]): UniversalIdeaId[] {
  const allowed: UniversalIdeaId[] = [
    'inner_stillness',
    'diversity',
    'dialogue_balance',
    'peace_unity',
    'hospitality',
    'covenant_trust',
    'light_wisdom',
  ];
  return Array.from(new Set(ideas.filter((i) => allowed.includes(i)))).slice(
    0,
    BACKOFFICE_LIMITS.MAX_IDEAS,
  );
}

function sanitizeHex(hex: string): string {
  const clean = hex.trim();
  return BACKOFFICE_LIMITS.HEX_PATTERN.test(clean) ? clean : '#D4A843';
}

function sanitizeOptionalCommunities(list?: string[]): string[] | undefined {
  if (!list) return undefined;
  const unique = Array.from(
    new Set(list.map((c) => c.trim().slice(0, 40)).filter(Boolean)),
  ).slice(0, BACKOFFICE_LIMITS.MAX_COMMUNITIES);
  return unique;
}

const VALID_LAYER_SET = new Set([
  'L1_Multidisciplinary',
  'L2_BodyOriented',
  'L3_Emotional',
  'L4_Meta_System',
]);

function sanitizeOptionalLayers(list?: string[]): string[] | undefined {
  if (!list) return undefined;
  const unique = Array.from(
    new Set(list.map((l) => l.trim()).filter((l) => VALID_LAYER_SET.has(l))),
  ).slice(0, BACKOFFICE_LIMITS.MAX_LAYERS);
  return unique;
}

function parseEditorProfile(uid: string, data: Record<string, unknown>): EditorProfile {
  return {
    uid,
    email: String(data.email ?? ''),
    displayName: clampDisplayName(String(data.displayName ?? '')),
    role: parseBackofficeRole(data.role),
    status: data.status === 'suspended' ? 'suspended' : 'active',
    allowedLanguages: Array.isArray(data.allowedLanguages)
      ? data.allowedLanguages.map(String)
      : ['he'],
    allowedContentTypes: Array.isArray(data.allowedContentTypes)
      ? (data.allowedContentTypes.map(String) as BackofficeContentType[])
      : ['concept'],
    ...(Array.isArray(data.allowedCommunities)
      ? { allowedCommunities: data.allowedCommunities.map(String).slice(0, BACKOFFICE_LIMITS.MAX_COMMUNITIES) }
      : {}),
    ...(Array.isArray(data.allowedLayers)
      ? { allowedLayers: data.allowedLayers.map(String).slice(0, BACKOFFICE_LIMITS.MAX_LAYERS) }
      : {}),
    approvedBy: String(data.approvedBy ?? ''),
    affiliation: String(data.affiliation ?? '').slice(0, BACKOFFICE_LIMITS.AFFILIATION_MAX),
    note: String(data.note ?? '').slice(0, BACKOFFICE_LIMITS.NOTE_MAX),
    createdAtMs: toMillis(data.createdAt),
    updatedAtMs: toMillis(data.updatedAt),
  };
}

function parseEditorInvite(inviteId: string, data: Record<string, unknown>): EditorInvite {
  return {
    inviteId,
    email: String(data.email ?? ''),
    displayName: clampDisplayName(String(data.displayName ?? '')),
    role: parseBackofficeRole(data.role),
    allowedLanguages: Array.isArray(data.allowedLanguages)
      ? data.allowedLanguages.map(String)
      : ['en'],
    allowedContentTypes: Array.isArray(data.allowedContentTypes)
      ? (data.allowedContentTypes.map(String) as BackofficeContentType[])
      : ['concept'],
    ...(Array.isArray(data.allowedCommunities)
      ? { allowedCommunities: data.allowedCommunities.map(String).slice(0, BACKOFFICE_LIMITS.MAX_COMMUNITIES) }
      : {}),
    ...(Array.isArray(data.allowedLayers)
      ? { allowedLayers: data.allowedLayers.map(String).slice(0, BACKOFFICE_LIMITS.MAX_LAYERS) }
      : {}),
    status: (data.status === 'claimed' || data.status === 'revoked' ? data.status : 'invited'),
    invitedBy: String(data.invitedBy ?? ''),
    claimedByUid: String(data.claimedByUid ?? ''),
    note: String(data.note ?? ''),
    createdAtMs: toMillis(data.createdAt),
    updatedAtMs: toMillis(data.updatedAt),
  };
}

function parseEditorRequest(requesterId: string, data: Record<string, unknown>): EditorRequest {
  return {
    requesterId,
    email: String(data.email ?? ''),
    displayName: clampDisplayName(String(data.displayName ?? '')),
    requestedLanguages: Array.isArray(data.requestedLanguages)
      ? data.requestedLanguages.map(String)
      : ['en'],
    requestedContentTypes: Array.isArray(data.requestedContentTypes)
      ? (data.requestedContentTypes.map(String) as BackofficeContentType[])
      : ['concept'],
    bioNote: String(data.bioNote ?? ''),
    status: (data.status === 'approved' || data.status === 'rejected' ? data.status : 'pending'),
    reviewNote: String(data.reviewNote ?? ''),
    createdAtMs: toMillis(data.createdAt),
    updatedAtMs: toMillis(data.updatedAt),
  };
}

function parsePublishedContent(itemId: string, data: Record<string, unknown>): PublishedContentItem {
  return {
    itemId,
    contentType: (ALL_CONTENT_TYPES.includes(data.contentType as BackofficeContentType)
      ? data.contentType
      : 'concept') as BackofficeContentType,
    communityId: String(data.communityId ?? 'judaism') as CommunityId | 'universal',
    universalIdeas: Array.isArray(data.universalIdeas)
      ? (data.universalIdeas.map(String) as UniversalIdeaId[])
      : [],
    placeId: String(data.placeId ?? 'hall_of_communities') as PlaceId,
    accentHex: sanitizeHex(String(data.accentHex ?? '#D4A843')),
    isCustom: Boolean(data.isCustom),
    lastEditedLanguage: String(data.lastEditedLanguage ?? 'he'),
    translations:
      data.translations && typeof data.translations === 'object'
        ? (data.translations as Record<string, EditorialFieldMap>)
        : {},
    version: Number(data.version ?? 1),
    updatedByName: String(data.updatedByName ?? 'Admin'),
    updatedByUid: String(data.updatedByUid ?? ''),
    createdAtMs: toMillis(data.createdAt),
    updatedAtMs: toMillis(data.updatedAt),
  };
}

function parseDraft(draftId: string, data: Record<string, unknown>): ContentDraft {
  return {
    draftId,
    targetItemId: String(data.targetItemId ?? ''),
    isCustom: Boolean(data.isCustom),
    contentType: (ALL_CONTENT_TYPES.includes(data.contentType as BackofficeContentType)
      ? data.contentType
      : 'concept') as BackofficeContentType,
    languageCode: String(data.languageCode ?? 'he'),
    communityId: String(data.communityId ?? 'judaism') as CommunityId | 'universal',
    universalIdeas: Array.isArray(data.universalIdeas)
      ? (data.universalIdeas.map(String) as UniversalIdeaId[])
      : [],
    placeId: String(data.placeId ?? 'hall_of_communities') as PlaceId,
    accentHex: sanitizeHex(String(data.accentHex ?? '#D4A843')),
    proposedFields:
      data.proposedFields && typeof data.proposedFields === 'object'
        ? (data.proposedFields as EditorialFieldMap)
        : {},
    changeSummary: String(data.changeSummary ?? ''),
    status: (['draft', 'pending_review', 'approved', 'rejected'].includes(String(data.status))
      ? data.status
      : 'draft') as DraftStatus,
    authorId: String(data.authorId ?? ''),
    authorName: String(data.authorName ?? 'Editor'),
    reviewNote: String(data.reviewNote ?? ''),
    reviewedByUid: String(data.reviewedByUid ?? ''),
    createdAtMs: toMillis(data.createdAt),
    updatedAtMs: toMillis(data.updatedAt),
  };
}

// ------------------------------------------------------------------
// Public Live Overlay Read (Quota-bounded, offline resilient)
// ------------------------------------------------------------------
export async function fetchPublicBackofficeBundle(): Promise<{
  languages: BackofficeLanguage[];
  publishedItems: PublishedContentItem[];
}> {
  if (!isFirebaseReady) {
    return { languages: [], publishedItems: [] };
  }

  let languages: BackofficeLanguage[] = [];
  let publishedItems: PublishedContentItem[] = [];

  try {
    const langSnap = await getDocs(
      query(collection(db, 'backofficeLanguages'), limit(30)),
    );
    languages = langSnap.docs.map((d) => {
      const data = d.data();
      return {
        code: String(data.code ?? d.id),
        nativeName: String(data.nativeName ?? d.id),
        englishName: String(data.englishName ?? d.id),
        shortLabel: String(data.shortLabel ?? d.id.toUpperCase()),
        direction: data.direction === 'rtl' ? 'rtl' : 'ltr',
        fallbackLang: (['he', 'ar', 'en'].includes(String(data.fallbackLang))
          ? data.fallbackLang
          : 'en') as LanguageCode,
        enabledInApp: Boolean(data.enabledInApp),
        enabledForEditing: Boolean(data.enabledForEditing),
        updatedAtMs: toMillis(data.updatedAt),
      };
    });
  } catch (err) {
    console.warn('Back Office languages unavailable (using core languages):', err);
  }

  try {
    const pubSnap = await getDocs(
      query(collection(db, 'publishedContent'), limit(200)),
    );
    publishedItems = pubSnap.docs.map((d) =>
      parsePublishedContent(d.id, d.data() as Record<string, unknown>),
    );
  } catch (err) {
    console.warn('Back Office published content unavailable (using built-in matrix):', err);
  }

  return { languages, publishedItems };
}

// ------------------------------------------------------------------
// Editor Auth & RBAC Access Resolution
// ------------------------------------------------------------------
export async function resolveEditorAccess(
  user: User | null,
  allLanguageCodes: string[],
): Promise<EditorAccessState> {
  if (!isFirebaseReady) {
    return {
      kind: 'offline',
      uid: null,
      email: null,
      displayName: null,
      role: null,
      allowedLanguages: [],
      allowedContentTypes: [],
      profile: null,
      pendingInvite: null,
      ownRequest: null,
    };
  }

  if (!user) {
    return {
      kind: 'signed_out',
      uid: null,
      email: null,
      displayName: null,
      role: null,
      allowedLanguages: [],
      allowedContentTypes: [],
      profile: null,
      pendingInvite: null,
      ownRequest: null,
    };
  }

  const email = user.email ? normalizeEmail(user.email) : '';
  const displayName = clampDisplayName(user.displayName || email.split('@')[0]);

  if (!user.emailVerified || !email) {
    return {
      kind: 'unverified',
      uid: user.uid,
      email: email || null,
      displayName,
      role: null,
      allowedLanguages: [],
      allowedContentTypes: [],
      profile: null,
      pendingInvite: null,
      ownRequest: null,
    };
  }

  const allLangs = allLanguageCodes.length > 0 ? allLanguageCodes : ['he', 'ar', 'en'];
  const isBootstrapAdmin = email === normalizeEmail(ADMIN_BOOTSTRAP_EMAIL);
  const hasAdminMarker = isBootstrapAdmin ? true : await checkAdminMarker(user.uid);

  let profile: EditorProfile | null = null;
  try {
    const profSnap = await getDoc(doc(db, 'editors', user.uid));
    if (profSnap.exists()) {
      profile = parseEditorProfile(user.uid, profSnap.data() as Record<string, unknown>);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `editors/${user.uid}`);
  }

  if (
    isBootstrapAdmin ||
    hasAdminMarker ||
    (profile && profile.status === 'active' && profile.role === 'super_admin')
  ) {
    return {
      kind: 'super_admin',
      uid: user.uid,
      email,
      displayName: profile?.displayName ?? displayName,
      role: 'super_admin',
      allowedLanguages: allLangs,
      allowedContentTypes: [...ALL_CONTENT_TYPES],
      profile,
      pendingInvite: null,
      ownRequest: null,
    };
  }

  if (profile) {
    if (profile.status === 'suspended') {
      return {
        kind: 'suspended',
        uid: user.uid,
        email,
        displayName: profile.displayName,
        role: profile.role,
        allowedLanguages: [],
        allowedContentTypes: [],
        profile,
        pendingInvite: null,
        ownRequest: null,
      };
    }

    return {
      kind: 'active_editor',
      uid: user.uid,
      email,
      displayName: profile.displayName,
      role: profile.role,
      allowedLanguages: profile.allowedLanguages,
      allowedContentTypes: profile.allowedContentTypes,
      allowedCommunities: profile.allowedCommunities,
      allowedLayers: profile.allowedLayers,
      profile,
      pendingInvite: null,
      ownRequest: null,
    };
  }

  // Check if pre-invited by Gmail
  const emailKey = normalizeEmailKey(email);
  try {
    const invSnap = await getDoc(doc(db, 'editorInvites', emailKey));
    if (invSnap.exists()) {
      const invite = parseEditorInvite(emailKey, invSnap.data() as Record<string, unknown>);
      if (invite.status === 'invited' && invite.email === email) {
        return {
          kind: 'invite_ready',
          uid: user.uid,
          email,
          displayName,
          role: invite.role,
          allowedLanguages: invite.allowedLanguages,
          allowedContentTypes: invite.allowedContentTypes,
          allowedCommunities: invite.allowedCommunities,
          allowedLayers: invite.allowedLayers,
          profile: null,
          pendingInvite: invite,
          ownRequest: null,
        };
      }
    }
  } catch (err) {
    console.warn('Could not check editor invite:', err);
  }

  // Check existing self-registration request
  try {
    const reqSnap = await getDoc(doc(db, 'editorRequests', user.uid));
    if (reqSnap.exists()) {
      const req = parseEditorRequest(user.uid, reqSnap.data() as Record<string, unknown>);
      return {
        kind: req.status === 'rejected' ? 'request_rejected' : 'request_pending',
        uid: user.uid,
        email,
        displayName: req.displayName,
        role: null,
        allowedLanguages: [],
        allowedContentTypes: [],
        profile: null,
        pendingInvite: null,
        ownRequest: req,
      };
    }
  } catch (err) {
    console.warn('Could not check editor request:', err);
  }

  return {
    kind: 'guest',
    uid: user.uid,
    email,
    displayName,
    role: null,
    allowedLanguages: [],
    allowedContentTypes: [],
    profile: null,
    pendingInvite: null,
    ownRequest: null,
  };
}

// Atomic batch claim: creates /editors/{uid} matching invite verbatim & marks invite claimed
export async function claimEditorInvite(user: User, invite: EditorInvite): Promise<void> {
  if (!user.email || !user.emailVerified) {
    throw new Error('Verified Google account required.');
  }
  const email = normalizeEmail(user.email);
  const emailKey = normalizeEmailKey(email);
  const batch = writeBatch(db);
  const now = serverTimestamp();

  batch.set(doc(db, 'editors', user.uid), {
    uid: user.uid,
    email,
    displayName: clampDisplayName(user.displayName || invite.displayName),
    role: invite.role,
    status: 'active',
    allowedLanguages: sanitizeLangList(invite.allowedLanguages),
    allowedContentTypes: sanitizeContentTypeList(invite.allowedContentTypes),
    ...(invite.allowedCommunities ? { allowedCommunities: sanitizeOptionalCommunities(invite.allowedCommunities) ?? [] } : {}),
    ...(invite.allowedLayers ? { allowedLayers: sanitizeOptionalLayers(invite.allowedLayers) ?? [] } : {}),
    approvedBy: invite.invitedBy,
    note: invite.note.slice(0, BACKOFFICE_LIMITS.NOTE_MAX),
    createdAt: now,
    updatedAt: now,
  });

  batch.update(doc(db, 'editorInvites', emailKey), {
    status: 'claimed',
    claimedByUid: user.uid,
    updatedAt: now,
  });

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `editors/${user.uid}`);
  }
}

export async function submitEditorRequest(
  user: User,
  input: {
    displayName: string;
    requestedLanguages: string[];
    requestedContentTypes: BackofficeContentType[];
    bioNote: string;
  },
): Promise<void> {
  if (!user.email || !user.emailVerified) {
    throw new Error('Verified Google account required.');
  }
  const email = normalizeEmail(user.email);
  const reqRef = doc(db, 'editorRequests', user.uid);
  const safeBio = input.bioNote.trim().slice(0, BACKOFFICE_LIMITS.BIO_NOTE_MAX) || 'International collaborator';

  try {
    const snap = await getDoc(reqRef);
    if (!snap.exists()) {
      await setDoc(reqRef, {
        requesterId: user.uid,
        email,
        displayName: clampDisplayName(input.displayName, email.split('@')[0]),
        requestedLanguages: sanitizeLangList(input.requestedLanguages),
        requestedContentTypes: sanitizeContentTypeList(input.requestedContentTypes),
        bioNote: safeBio,
        status: 'pending',
        reviewNote: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(reqRef, {
        displayName: clampDisplayName(input.displayName, email.split('@')[0]),
        requestedLanguages: sanitizeLangList(input.requestedLanguages),
        requestedContentTypes: sanitizeContentTypeList(input.requestedContentTypes),
        bioNote: safeBio,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `editorRequests/${user.uid}`);
  }
}

// ------------------------------------------------------------------
// Super-Admin Team & Language Management
// ------------------------------------------------------------------
export async function fetchAdminEditorDirectory(): Promise<{
  editors: EditorProfile[];
  invites: EditorInvite[];
  requests: EditorRequest[];
}> {
  try {
    const [edSnap, invSnap, reqSnap] = await Promise.all([
      getDocs(query(collection(db, 'editors'), orderBy('updatedAt', 'desc'), limit(100))),
      getDocs(query(collection(db, 'editorInvites'), orderBy('updatedAt', 'desc'), limit(100))),
      getDocs(query(collection(db, 'editorRequests'), orderBy('updatedAt', 'desc'), limit(100))),
    ]);

    return {
      editors: edSnap.docs.map((d) => parseEditorProfile(d.id, d.data() as Record<string, unknown>)),
      invites: invSnap.docs.map((d) => parseEditorInvite(d.id, d.data() as Record<string, unknown>)),
      requests: reqSnap.docs.map((d) => parseEditorRequest(d.id, d.data() as Record<string, unknown>)),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'editors');
  }
}

export async function createOrUpdateEditorInvite(
  adminEmail: string,
  input: {
    email: string;
    displayName: string;
    role: BackofficeRole;
    allowedLanguages: string[];
    allowedContentTypes: BackofficeContentType[];
    allowedCommunities?: string[];
    allowedLayers?: string[];
    note: string;
  },
): Promise<void> {
  const email = normalizeEmail(input.email);
  if (!isValidBackofficeEmail(email)) {
    throw new Error('Invalid Gmail address.');
  }
  const inviteId = normalizeEmailKey(email);
  const invRef = doc(db, 'editorInvites', inviteId);
  const safeName = clampDisplayName(input.displayName, email.split('@')[0]);
  const safeRole: Exclude<BackofficeRole, 'super_admin'> =
    input.role === 'super_admin' ? 'domain_manager' : input.role;
  const safeLangs = sanitizeLangList(input.allowedLanguages);
  const safeTypes = sanitizeContentTypeList(input.allowedContentTypes);
  const safeCommunities = sanitizeOptionalCommunities(input.allowedCommunities);
  const safeLayers = sanitizeOptionalLayers(input.allowedLayers);
  const safeNote = input.note.trim().slice(0, BACKOFFICE_LIMITS.NOTE_MAX);

  try {
    const snap = await getDoc(invRef);
    if (!snap.exists()) {
      await setDoc(invRef, {
        email,
        displayName: safeName,
        role: safeRole,
        allowedLanguages: safeLangs,
        allowedContentTypes: safeTypes,
        ...(safeCommunities ? { allowedCommunities: safeCommunities } : {}),
        ...(safeLayers ? { allowedLayers: safeLayers } : {}),
        status: 'invited',
        invitedBy: normalizeEmail(adminEmail),
        claimedByUid: '',
        note: safeNote,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      if (snap.data().status === 'claimed') {
        throw new Error('This Gmail user already claimed their invite. Edit them in the Active Editors list.');
      }
      await updateDoc(invRef, {
        displayName: safeName,
        role: safeRole,
        allowedLanguages: safeLangs,
        allowedContentTypes: safeTypes,
        ...(safeCommunities !== undefined ? { allowedCommunities: safeCommunities } : {}),
        ...(safeLayers !== undefined ? { allowedLayers: safeLayers } : {}),
        status: 'invited',
        note: safeNote,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    if (
      err instanceof Error &&
      err.message.startsWith('This Gmail user already claimed')
    ) {
      throw err;
    }
    handleFirestoreError(err, OperationType.WRITE, `editorInvites/${inviteId}`);
  }
}

export async function updateEditorInvite(
  adminEmail: string,
  inviteId: string,
  patch: {
    email: string;
    displayName: string;
    role: Exclude<BackofficeRole, 'super_admin'>;
    status: 'invited' | 'revoked';
    allowedLanguages: string[];
    allowedContentTypes: BackofficeContentType[];
    allowedCommunities?: string[];
    allowedLayers?: string[];
    note: string;
  },
): Promise<void> {
  const safeOldId = sanitizeBackofficeId(inviteId);
  const email = normalizeEmail(patch.email);
  if (!isValidBackofficeEmail(email)) {
    throw new Error('Invalid Gmail address.');
  }
  const nextInviteId = normalizeEmailKey(email);
  const safeName = clampDisplayName(patch.displayName, email.split('@')[0]);
  const safeRole = patch.role;
  const safeStatus: 'invited' | 'revoked' = patch.status === 'revoked' ? 'revoked' : 'invited';
  const safeLangs = sanitizeLangList(patch.allowedLanguages);
  const safeTypes = sanitizeContentTypeList(patch.allowedContentTypes);
  const safeCommunities = sanitizeOptionalCommunities(patch.allowedCommunities);
  const safeLayers = sanitizeOptionalLayers(patch.allowedLayers);
  const safeNote = patch.note.trim().slice(0, BACKOFFICE_LIMITS.NOTE_MAX);

  try {
    if (nextInviteId === safeOldId) {
      await updateDoc(doc(db, 'editorInvites', safeOldId), {
        displayName: safeName,
        role: safeRole,
        status: safeStatus,
        allowedLanguages: safeLangs,
        allowedContentTypes: safeTypes,
        ...(safeCommunities !== undefined ? { allowedCommunities: safeCommunities } : {}),
        ...(safeLayers !== undefined ? { allowedLayers: safeLayers } : {}),
        note: safeNote,
        updatedAt: serverTimestamp(),
      });
    } else {
      const nextRef = doc(db, 'editorInvites', nextInviteId);
      const existingNext = await getDoc(nextRef);
      if (existingNext.exists()) {
        throw new Error('An invitation already exists for this Gmail address.');
      }
      const batch = writeBatch(db);
      const now = serverTimestamp();
      batch.set(nextRef, {
        email,
        displayName: safeName,
        role: safeRole,
        allowedLanguages: safeLangs,
        allowedContentTypes: safeTypes,
        ...(safeCommunities ? { allowedCommunities: safeCommunities } : {}),
        ...(safeLayers ? { allowedLayers: safeLayers } : {}),
        status: 'invited',
        invitedBy: normalizeEmail(adminEmail),
        claimedByUid: '',
        note: safeNote,
        createdAt: now,
        updatedAt: now,
      });
      batch.delete(doc(db, 'editorInvites', safeOldId));
      await batch.commit();
    }
  } catch (err) {
    if (err instanceof Error && err.message === 'An invitation already exists for this Gmail address.') {
      throw err;
    }
    handleFirestoreError(err, OperationType.WRITE, `editorInvites/${nextInviteId}`);
  }
}

export async function deleteEditorInvite(inviteId: string): Promise<void> {
  const safeId = sanitizeBackofficeId(inviteId);
  try {
    await deleteDoc(doc(db, 'editorInvites', safeId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `editorInvites/${safeId}`);
  }
}

export async function revokeEditorInvite(inviteId: string): Promise<void> {
  try {
    await updateDoc(doc(db, 'editorInvites', inviteId), {
      status: 'revoked',
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `editorInvites/${inviteId}`);
  }
}

export async function approveEditorRequest(
  adminEmail: string,
  req: EditorRequest,
  config: {
    displayName?: string;
    affiliation?: string;
    note?: string;
    role: BackofficeRole;
    allowedLanguages: string[];
    allowedContentTypes: BackofficeContentType[];
    allowedCommunities?: string[];
    allowedLayers?: string[];
    reviewNote: string;
  },
): Promise<void> {
  const batch = writeBatch(db);
  const now = serverTimestamp();
  const safeAffiliation = (config.affiliation ?? '').trim().slice(0, BACKOFFICE_LIMITS.AFFILIATION_MAX);
  const safeNote = (config.note ?? '').trim().slice(0, BACKOFFICE_LIMITS.NOTE_MAX);
  const safeCommunities = sanitizeOptionalCommunities(config.allowedCommunities);
  const safeLayers = sanitizeOptionalLayers(config.allowedLayers);

  batch.set(doc(db, 'editors', req.requesterId), {
    uid: req.requesterId,
    email: normalizeEmail(req.email),
    displayName: clampDisplayName(config.displayName || req.displayName),
    role: config.role,
    status: 'active',
    allowedLanguages: sanitizeLangList(config.allowedLanguages),
    allowedContentTypes: sanitizeContentTypeList(config.allowedContentTypes),
    ...(safeCommunities ? { allowedCommunities: safeCommunities } : {}),
    ...(safeLayers ? { allowedLayers: safeLayers } : {}),
    approvedBy: normalizeEmail(adminEmail),
    affiliation: safeAffiliation,
    note: safeNote,
    createdAt: now,
    updatedAt: now,
  });

  batch.update(doc(db, 'editorRequests', req.requesterId), {
    status: 'approved',
    reviewNote: config.reviewNote.trim().slice(0, BACKOFFICE_LIMITS.NOTE_MAX),
    updatedAt: now,
  });

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `editorRequests/${req.requesterId}`);
  }
}

export async function rejectEditorRequest(requesterId: string, reviewNote: string): Promise<void> {
  try {
    await updateDoc(doc(db, 'editorRequests', requesterId), {
      status: 'rejected',
      reviewNote: reviewNote.trim().slice(0, BACKOFFICE_LIMITS.NOTE_MAX),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `editorRequests/${requesterId}`);
  }
}

export async function updateEditorPermissions(
  adminEmail: string,
  editorUid: string,
  patch: {
    displayName: string;
    affiliation?: string;
    note?: string;
    role: BackofficeRole;
    status: EditorStatus;
    allowedLanguages: string[];
    allowedContentTypes: BackofficeContentType[];
    allowedCommunities?: string[];
    allowedLayers?: string[];
  },
): Promise<void> {
  const safeUid = sanitizeBackofficeId(editorUid);
  const safeCommunities = sanitizeOptionalCommunities(patch.allowedCommunities);
  const safeLayers = sanitizeOptionalLayers(patch.allowedLayers);
  try {
    await updateDoc(doc(db, 'editors', safeUid), {
      displayName: clampDisplayName(patch.displayName),
      affiliation: (patch.affiliation ?? '').trim().slice(0, BACKOFFICE_LIMITS.AFFILIATION_MAX),
      note: (patch.note ?? '').trim().slice(0, BACKOFFICE_LIMITS.NOTE_MAX),
      role: patch.role,
      status: patch.status,
      allowedLanguages: sanitizeLangList(patch.allowedLanguages),
      allowedContentTypes: sanitizeContentTypeList(patch.allowedContentTypes),
      ...(safeCommunities !== undefined ? { allowedCommunities: safeCommunities } : {}),
      ...(safeLayers !== undefined ? { allowedLayers: safeLayers } : {}),
      approvedBy: normalizeEmail(adminEmail),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `editors/${safeUid}`);
  }
}

export async function deleteEditorProfile(editorUid: string): Promise<void> {
  const safeUid = sanitizeBackofficeId(editorUid);
  try {
    await deleteDoc(doc(db, 'editors', safeUid));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `editors/${safeUid}`);
  }
}

export async function saveBackofficeLanguage(lang: {
  code: string;
  nativeName: string;
  englishName: string;
  shortLabel: string;
  direction: 'rtl' | 'ltr';
  fallbackLang: LanguageCode;
  enabledInApp: boolean;
  enabledForEditing: boolean;
}): Promise<void> {
  const code = lang.code.trim().toLowerCase();
  if (!isValidLanguageCode(code)) {
    throw new Error('Invalid ISO language code.');
  }
  const ref = doc(db, 'backofficeLanguages', code);
  const payload = {
    nativeName: lang.nativeName.trim().slice(0, BACKOFFICE_LIMITS.LANG_NAME_MAX) || code,
    englishName: lang.englishName.trim().slice(0, BACKOFFICE_LIMITS.LANG_NAME_MAX) || code,
    shortLabel: lang.shortLabel.trim().slice(0, BACKOFFICE_LIMITS.LANG_SHORT_MAX) || code.toUpperCase(),
    direction: lang.direction === 'rtl' ? 'rtl' : 'ltr',
    fallbackLang: lang.fallbackLang,
    enabledInApp: Boolean(lang.enabledInApp),
    enabledForEditing: Boolean(lang.enabledForEditing),
    updatedAt: serverTimestamp(),
  };

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        code,
        ...payload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, payload);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `backofficeLanguages/${code}`);
  }
}

// ------------------------------------------------------------------
// Editorial Drafts, Review Queue & Live Publishing
// ------------------------------------------------------------------
export async function fetchContentDrafts(access: EditorAccessState): Promise<ContentDraft[]> {
  if (!access.uid) return [];
  const colRef = collection(db, 'contentDrafts');

  try {
    if (access.kind === 'super_admin') {
      const snap = await getDocs(query(colRef, orderBy('updatedAt', 'desc'), limit(100)));
      return snap.docs.map((d) => parseDraft(d.id, d.data() as Record<string, unknown>));
    }

    const byId = new Map<string, ContentDraft>();
    // Always fetch own drafts
    const ownSnap = await getDocs(
      query(colRef, where('authorId', '==', access.uid), limit(60)),
    );
    for (const d of ownSnap.docs) {
      byId.set(d.id, parseDraft(d.id, d.data() as Record<string, unknown>));
    }

    // Reviewers and domain managers also fetch pending_review drafts inside their authorized language x contentType pairs
    if (access.role === 'reviewer' || access.role === 'domain_manager') {
      const pairs: Array<[string, BackofficeContentType]> = [];
      for (const lang of access.allowedLanguages.slice(0, 6)) {
        for (const ct of access.allowedContentTypes.slice(0, 6)) {
          pairs.push([lang, ct]);
        }
      }
      const results = await Promise.all(
        pairs.map(([lang, ct]) =>
          getDocs(
            query(
              colRef,
              where('languageCode', '==', lang),
              where('contentType', '==', ct),
              where('status', '==', 'pending_review'),
              limit(25),
            ),
          ),
        ),
      );
      for (const snap of results) {
        for (const d of snap.docs) {
          byId.set(d.id, parseDraft(d.id, d.data() as Record<string, unknown>));
        }
      }
    }

    return Array.from(byId.values()).sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'contentDrafts');
  }
}

export async function saveContentDraft(
  user: User,
  input: {
    draftId?: string;
    targetItemId: string;
    isCustom: boolean;
    contentType: BackofficeContentType;
    languageCode: string;
    communityId: string;
    universalIdeas: UniversalIdeaId[];
    placeId: PlaceId;
    accentHex: string;
    proposedFields: EditorialFieldMap;
    changeSummary: string;
    status: 'draft' | 'pending_review';
  },
): Promise<string> {
  const safeTargetId = sanitizeBackofficeId(input.targetItemId);
  const safeDraftId = input.draftId
    ? sanitizeBackofficeId(input.draftId)
    : sanitizeBackofficeId(`draft_${safeTargetId}_${input.languageCode}_${Date.now()}`);
  const ref = doc(db, 'contentDrafts', safeDraftId);
  const authorName = clampDisplayName(user.displayName || user.email?.split('@')[0]);
  const safeFields = sanitizeFieldMap(input.proposedFields);
  const safeSummary =
    input.changeSummary.trim().slice(0, BACKOFFICE_LIMITS.CHANGE_SUMMARY_MAX) || 'Content update';

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        draftId: safeDraftId,
        targetItemId: safeTargetId,
        isCustom: Boolean(input.isCustom),
        contentType: input.contentType,
        languageCode: input.languageCode.trim().toLowerCase(),
        communityId: input.communityId.slice(0, 40),
        universalIdeas: sanitizeIdeasList(input.universalIdeas),
        placeId: input.placeId.slice(0, 60),
        accentHex: sanitizeHex(input.accentHex),
        proposedFields: safeFields,
        changeSummary: safeSummary,
        status: input.status,
        authorId: user.uid,
        authorName,
        reviewNote: '',
        reviewedByUid: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        communityId: input.communityId.slice(0, 40),
        universalIdeas: sanitizeIdeasList(input.universalIdeas),
        placeId: input.placeId.slice(0, 60),
        accentHex: sanitizeHex(input.accentHex),
        proposedFields: safeFields,
        changeSummary: safeSummary,
        status: input.status,
        authorName,
        updatedAt: serverTimestamp(),
      });
    }
    return safeDraftId;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `contentDrafts/${safeDraftId}`);
  }
}

export async function deleteOwnDraft(draftId: string): Promise<void> {
  const safeId = sanitizeBackofficeId(draftId);
  try {
    await deleteDoc(doc(db, 'contentDrafts', safeId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `contentDrafts/${safeId}`);
  }
}

export async function publishContentDirectly(
  user: User,
  isSuperAdminRole: boolean,
  input: {
    itemId: string;
    isCustom: boolean;
    contentType: BackofficeContentType;
    languageCode: string;
    communityId: string;
    universalIdeas: UniversalIdeaId[];
    placeId: PlaceId;
    accentHex: string;
    fields: EditorialFieldMap;
  },
): Promise<void> {
  const safeItemId = sanitizeBackofficeId(input.itemId);
  const langCode = input.languageCode.trim().toLowerCase();
  const ref = doc(db, 'publishedContent', safeItemId);
  const safeFields = sanitizeFieldMap(input.fields);
  const updatedByName = clampDisplayName(user.displayName || user.email?.split('@')[0]);

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        itemId: safeItemId,
        contentType: input.contentType,
        communityId: input.communityId.slice(0, 40),
        universalIdeas: sanitizeIdeasList(input.universalIdeas),
        placeId: input.placeId.slice(0, 60),
        accentHex: sanitizeHex(input.accentHex),
        isCustom: Boolean(input.isCustom),
        lastEditedLanguage: langCode,
        translations: { [langCode]: safeFields },
        version: 1,
        updatedByName,
        updatedByUid: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const existingData = snap.data();
      const prevTranslations =
        existingData.translations && typeof existingData.translations === 'object'
          ? (existingData.translations as Record<string, EditorialFieldMap>)
          : {};
      const nextVersion = Number(existingData.version ?? 1) + 1;

      if (isSuperAdminRole) {
        await updateDoc(ref, {
          communityId: input.communityId.slice(0, 40),
          universalIdeas: sanitizeIdeasList(input.universalIdeas),
          placeId: input.placeId.slice(0, 60),
          accentHex: sanitizeHex(input.accentHex),
          lastEditedLanguage: langCode,
          translations: {
            ...prevTranslations,
            [langCode]: safeFields,
          },
          version: nextVersion,
          updatedByName,
          updatedByUid: user.uid,
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(ref, {
          lastEditedLanguage: langCode,
          translations: {
            ...prevTranslations,
            [langCode]: safeFields,
          },
          version: nextVersion,
          updatedByName,
          updatedByUid: user.uid,
          updatedAt: serverTimestamp(),
        });
      }
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `publishedContent/${safeItemId}`);
  }
}

export async function approveDraftAndPublish(
  user: User,
  isSuperAdminRole: boolean,
  draft: ContentDraft,
  reviewNote: string,
): Promise<void> {
  const safeItemId = sanitizeBackofficeId(draft.targetItemId);
  const pubRef = doc(db, 'publishedContent', safeItemId);
  const draftRef = doc(db, 'contentDrafts', draft.draftId);
  const updatedByName = clampDisplayName(user.displayName || user.email?.split('@')[0]);
  const safeNote = reviewNote.trim().slice(0, BACKOFFICE_LIMITS.REVIEW_NOTE_MAX);
  const safeFields = sanitizeFieldMap(draft.proposedFields);

  try {
    const existingPubSnap = await getDoc(pubRef);
    const batch = writeBatch(db);
    const now = serverTimestamp();

    if (!existingPubSnap.exists()) {
      batch.set(pubRef, {
        itemId: safeItemId,
        contentType: draft.contentType,
        communityId: draft.communityId,
        universalIdeas: sanitizeIdeasList(draft.universalIdeas),
        placeId: draft.placeId,
        accentHex: sanitizeHex(draft.accentHex),
        isCustom: draft.isCustom,
        lastEditedLanguage: draft.languageCode,
        translations: { [draft.languageCode]: safeFields },
        version: 1,
        updatedByName,
        updatedByUid: user.uid,
        createdAt: now,
        updatedAt: now,
      });
    } else {
      const prevData = existingPubSnap.data();
      const prevTranslations =
        prevData.translations && typeof prevData.translations === 'object'
          ? (prevData.translations as Record<string, EditorialFieldMap>)
          : {};
      const nextVersion = Number(prevData.version ?? 1) + 1;

      if (isSuperAdminRole) {
        batch.update(pubRef, {
          communityId: draft.communityId,
          universalIdeas: sanitizeIdeasList(draft.universalIdeas),
          placeId: draft.placeId,
          accentHex: sanitizeHex(draft.accentHex),
          lastEditedLanguage: draft.languageCode,
          translations: {
            ...prevTranslations,
            [draft.languageCode]: safeFields,
          },
          version: nextVersion,
          updatedByName,
          updatedByUid: user.uid,
          updatedAt: now,
        });
      } else {
        batch.update(pubRef, {
          lastEditedLanguage: draft.languageCode,
          translations: {
            ...prevTranslations,
            [draft.languageCode]: safeFields,
          },
          version: nextVersion,
          updatedByName,
          updatedByUid: user.uid,
          updatedAt: now,
        });
      }
    }

    batch.update(draftRef, {
      status: 'approved',
      reviewNote: safeNote,
      reviewedByUid: user.uid,
      updatedAt: now,
    });

    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `contentDrafts/${draft.draftId}`);
  }
}

export async function rejectDraft(
  user: User,
  draftId: string,
  reviewNote: string,
): Promise<void> {
  try {
    await updateDoc(doc(db, 'contentDrafts', draftId), {
      status: 'rejected',
      reviewNote: reviewNote.trim().slice(0, BACKOFFICE_LIMITS.REVIEW_NOTE_MAX),
      reviewedByUid: user.uid,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `contentDrafts/${draftId}`);
  }
}
