# Security Specification — Or Amim Back Office & Learner Data

## 1. Data Invariants
1. **Verified Gmail Identity**: Every write operation across learner and Back Office collections requires `request.auth != null && request.auth.token.email_verified == true`.
2. **Strict PII Isolation**: Documents containing email addresses (`/editors/{userId}`, `/editorInvites/{inviteId}`, `/editorRequests/{userId}`) are NEVER readable by other editors or the public — only by the owner/matching Gmail or a verified `super_admin`.
3. **Zero Self-Assigned Roles**: A user CANNOT create `/editors/{uid}` with arbitrary `role`, `allowedLanguages`, or `allowedContentTypes`. Self-creation of `/editors/{uid}` is ONLY permitted when claiming an active `'invited'` record in `/editorInvites/{authEmailKey()}` whose `email`, `role`, `allowedLanguages`, and `allowedContentTypes` match incoming fields verbatim, AND the invite is atomically transitioned to `'claimed'` in the same write batch (`getAfter()`).
4. **Per-Language & Per-Content-Type RBAC**: Every draft in `/contentDrafts/{draftId}` declares a single `languageCode` and `contentType`. Regular editors may only create/edit drafts when BOTH `languageCode in editor.allowedLanguages` AND `contentType in editor.allowedContentTypes` AND `editor.status == 'active'`.
5. **Role-Separated Publishing**: Regular `'editor'` users can NEVER write directly to `/publishedContent/{itemId}`. Only `super_admin` (unrestricted) or an active `'reviewer'` (strictly for their `allowedLanguages` and `allowedContentTypes`, modifying only `translations[lastEditedLanguage]`) may publish live content.
6. **Terminal State Locking**: Once a `/contentDrafts/{draftId}` reaches `'approved'` or `'rejected'`, or `/editorInvites/{inviteId}` reaches `'claimed'` or `'revoked'`, non-admin updates are permanently blocked.
7. **Temporal & Structural Integrity**: `createdAt == request.time` on create (immutable thereafter), `updatedAt == request.time` on every write, strict `hasAll`/`hasOnly` key checks, `isValidId()` on single-document operations, and explicit `.size()` bounds on every string and list.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unverified Admin Email Spoof**: Write to `/backofficeLanguages/fr` with `token.email == 'zoharrb@gmail.com'` and `token.email_verified == false`.
2. **Self-Assigned Super-Admin Escalation**: Uninvited user creates `/editors/{uid}` with `role: 'super_admin'` without a matching `/editorInvites/{authEmailKey()}`.
3. **Invite Privilege Tampering**: Invited user (`role: 'editor'`, `allowedLanguages: ['fr']`) tries to claim invite into `/editors/{uid}` with `role: 'super_admin'` or `allowedLanguages: ['fr', 'he']`.
4. **Non-Atomic Invite Claim**: Invited user creates `/editors/{uid}` without atomically marking `/editorInvites/{authEmailKey()}` as `status: 'claimed'` in the same batch.
5. **PII Cross-Read on Editors**: Active editor A attempts `get` or `list` on `/editors/{editorB_uid}` or `/editorRequests/{otherUid}`.
6. **Unauthorized Language Draft**: Active editor authorized ONLY for `['en']` tries to create `/contentDrafts/d1` with `languageCode: 'he'`.
7. **Unauthorized Content Type Draft**: Active editor authorized ONLY for `['card']` tries to create `/contentDrafts/d2` with `contentType: 'mission'`.
8. **Direct Publish Bypass by Editor**: Active `'editor'` tries to create/update `/publishedContent/som_grounding` directly instead of submitting a draft.
9. **Reviewer Cross-Language Overwrite**: Active `'reviewer'` authorized ONLY for `'fr'` tries to update `/publishedContent/som_grounding` modifying `translations.he` while claiming `lastEditedLanguage: 'fr'`.
10. **Terminal Draft Re-Open**: Author tries to update an `'approved'` or `'rejected'` draft back to `'pending_review'`.
11. **Shadow Field Injection**: Editor submits a draft containing an undocumented ghost key `autoApproved: true`.
12. **Resource Poisoning / Timestamp Spoof**: Editor submits a 10KB string into `changeSummary` or passes a forged client timestamp instead of `request.time`.
