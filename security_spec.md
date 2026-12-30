# Security Specification — The Big Trees Residence CMS & AdSense

## 1. Data Invariants
1. **Owner-Only Write Gate**: Only the verified owner account (`request.auth.token.email == 'abbadnailunnabhan034@gmail.com' && request.auth.token.email_verified == true`) may create, update, or delete documents in `/articles/{articleId}` and `/site_settings/{settingId}`.
2. **Public vs Draft Isolation**: Public visitors may only `get` or `list` `/articles/{articleId}` documents where `resource.data.published == true`. Unpublished drafts are readable only by the owner.
3. **AdSense Public Read & Strict Format**: Public visitors may only `get` `/site_settings/adsense` (never arbitrary settings documents or `list`). `publisherId` must be empty or match `^ca-pub-[0-9]{16}$`, and slot IDs must be empty or match `^[0-9]{6,20}$`.
4. **No PII Exposure**: Neither `/articles` nor `/site_settings` contains private user PII; `authorUid`/`updatedByUid` stores only Firebase UID and must match `request.auth.uid`.
5. **Temporal & Schema Integrity**: `createdAt` is immutable after creation (`incoming().createdAt == existing().createdAt`), and timestamps must match `request.time`. All strings and arrays have strict `.size()` bounds.

## 2. Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. Unauthenticated user attempts `create` on `/articles/artikel-99`.
2. Signed-in non-owner (`other@gmail.com`, verified) attempts `update` on `/articles/artikel-01`.
3. Owner email with `email_verified: false` (spoofed unverified token) attempts `update` on `/site_settings/adsense`.
4. Owner attempts Shadow Field injection (`{ ..., isSuperAdmin: true }`) on `/articles/artikel-01`.
5. Owner attempts invalid `publisherId: "<script>alert(1)</script>"` on `/site_settings/adsense`.
6. Owner attempts invalid document ID `/articles/../../hack` (fails `isValidId`).
7. Unauthenticated visitor attempts `get` on an unpublished draft article (`published: false`).
8. Unauthenticated visitor attempts `list` on `/articles` without filtering `published == true`.
9. Owner attempts to mutate immutable `createdAt` or `authorUid` on `/articles/artikel-01`.
10. Owner attempts to send oversized `content` (> 15,000 chars) or `pros` array (> 8 items).
11. Unauthenticated visitor attempts `list` on `/site_settings`.
12. Owner attempts to write arbitrary setting doc `/site_settings/other-doc` (only `adsense` allowed).
