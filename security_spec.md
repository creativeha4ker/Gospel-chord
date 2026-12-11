# Security Specification — G-Creative Gospel Songbook & CMS

## 1. Data Invariants
1. **Default-Deny Gate**: Unmatched paths deny all reads and writes.
2. **PII Isolation**: User email addresses reside exclusively under `/users/{userId}/private/{docId}` and are readable only by `isOwner(userId)` or `isAdmin()`.
3. **Zero Privilege Escalation**: Users creating `/users/{userId}` can only set `role == 'member'`. Only `isAdmin()` (bootstrapped verified `geecreative246@gmail.com` or existing `/admins/{uid}` record) can change roles or write `/admins/{uid}`.
4. **Verified Writer Mandate**: All user-generated mutations require `request.auth != null && request.auth.token.email_verified == true`.
5. **Publishing Gate**: Non-admin users may create/edit/delete their own unpublished draft songs (`authorUid == request.auth.uid && published == false`); only `isAdmin()` can publish globally (`published == true`), edit/delete any song, or manage learning materials, custom books, and categories.
6. **Immutable Ownership & Server Timestamps**: `createdAt` and `authorUid`/`ownerId` cannot change after creation; `createdAt` and `updatedAt` must equal `request.time`.

## 2. Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Song Write**: `create /songs/s1` with `auth == null` -> DENIED.
2. **Self-Admin Escalation on Signup**: `create /users/u1` with `{ role: 'admin' }` -> DENIED.
3. **Role Update Escalation**: `update /users/u1` by `u1` changing `role` from `'member'` to `'admin'` -> DENIED.
4. **Unverified Admin Email Spoof**: `create /customBooks/b1` with `{ email: 'geecreative246@gmail.com', email_verified: false }` -> DENIED.
5. **Cross-User PII Read**: `get /users/u2/private/info` signed in as `u1` (non-admin) -> DENIED.
6. **Shadow Ghost Field Injection**: `create /songs/s2` including extra field `isOfficial: true` -> DENIED by `keys().hasOnly(...)`.
7. **ID Poisoning**: `create /songs/invalid$id*123456` -> DENIED by `isValidId()`.
8. **String Size Overflow (Denial of Wallet)**: `create /songs/s3` with 20KB `title` -> DENIED by `title.size() <= 140`.
9. **Unbounded Array Injection**: `update /users/u1/preferences/settings` with 500 `favoriteSongIds` -> DENIED by `favoriteSongIds.size() <= 200`.
10. **Non-Admin Global Publish**: `create /songs/s4` by regular member with `published: true` -> DENIED.
11. **Timestamp Forgery**: `create /songs/s5` with backdated `createdAt` (`!= request.time`) -> DENIED.
12. **Blanket List Query Scraping**: `list /songs` without `where('published', '==', true)` or `where('authorUid', '==', uid)` by non-admin -> DENIED.
