import { canAuthorEditorialDraft, type EditorAccessState } from '../../backoffice/types';

export type BackOfficeSection =
  | 'content'
  | 'queue'
  | 'recommendations'
  | 'graph'
  | 'import_export'
  | 'editors'
  | 'languages'
  | 'traffic'
  | 'metrics';

export type BackOfficeNavGroupId = 'content' | 'review' | 'team' | 'governance';

export interface BackOfficeNavItemConfig {
  id: BackOfficeSection;
  requiresAuthor?: boolean;
  requiresSuperAdmin?: boolean;
}

export interface BackOfficeNavGroupConfig {
  id: BackOfficeNavGroupId;
  requiresSuperAdmin?: boolean;
  items: readonly BackOfficeNavItemConfig[];
}

/**
 * Canonical 4-group navigation layout for BackOfficeModal:
 * Content & Repository · Review & Approvals · Team & Permissions · Governance & Privacy.
 */
export const BACKOFFICE_NAV_GROUPS: readonly BackOfficeNavGroupConfig[] = [
  {
    id: 'content',
    items: [{ id: 'content' }, { id: 'graph' }, { id: 'import_export' }],
  },
  {
    id: 'review',
    items: [{ id: 'queue', requiresAuthor: true }, { id: 'recommendations' }],
  },
  {
    id: 'team',
    requiresSuperAdmin: true,
    items: [
      { id: 'editors', requiresSuperAdmin: true },
      { id: 'languages', requiresSuperAdmin: true },
    ],
  },
  {
    id: 'governance',
    items: [{ id: 'traffic', requiresSuperAdmin: true }, { id: 'metrics' }],
  },
];

export function canAccessBackOfficeSection(
  section: BackOfficeSection,
  access: Pick<EditorAccessState, 'role'>,
): boolean {
  const isSuperAdmin = access.role === 'super_admin';
  const canAuthor = canAuthorEditorialDraft(access.role);

  for (const group of BACKOFFICE_NAV_GROUPS) {
    const item = group.items.find((entry) => entry.id === section);
    if (!item) continue;
    if (group.requiresSuperAdmin && !isSuperAdmin) return false;
    if (item.requiresSuperAdmin && !isSuperAdmin) return false;
    if (item.requiresAuthor && !canAuthor) return false;
    return true;
  }
  return false;
}

export function getVisibleBackOfficeNavGroups(
  access: Pick<EditorAccessState, 'role'>,
): Array<{ id: BackOfficeNavGroupId; items: BackOfficeNavItemConfig[] }> {
  const isSuperAdmin = access.role === 'super_admin';
  return BACKOFFICE_NAV_GROUPS.filter((group) => !group.requiresSuperAdmin || isSuperAdmin)
    .map((group) => ({
      id: group.id,
      items: group.items.filter((item) => canAccessBackOfficeSection(item.id, access)),
    }))
    .filter((group) => group.items.length > 0);
}
