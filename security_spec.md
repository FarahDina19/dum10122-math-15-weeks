# Security Specification — Langkah Kecil (DUM10122 / DUM10222)

## Data Invariants
1. **Owner-Isolated Student Records (`/students/{uid}`)**: A student document ID must equal `request.auth.uid` and `data.uid == request.auth.uid`. Non-owners (except verified admins) cannot read, list, create, update, or delete any student record or PII (`icNumber`, `phone`, `address`, `spmResult`, `guardianName`, `guardianPhone`).
2. **Verified Admin Only (`isAdmin()`)**: Admin status requires either `(request.auth.token.email == 'dina85hai@gmail.com' && request.auth.token.email_verified == true)` or an existing document at `/admins/{request.auth.uid}`. Unverified emails never grant admin privileges.
3. **Immutable Ownership & Timestamps**: `uid` and `createdAt` cannot change after creation. `createdAt == request.time` on create; `updatedAt == request.time` on update.
4. **Strict Help Note Isolation (`/helpNotes/{noteId}`)**: Students can create notes only with `ownerUid == request.auth.uid`, list only notes matching their own `ownerUid`, and cannot modify `lecturerReply` or `resolved` fields (admin-only).
5. **No Self-Assigned Admin Roles (`/admins/{adminId}`)**: Non-admin users cannot create, update, or delete any document under `/admins/`.
6. **Bounded Strings & Maps**: Every string field has a `size()` cap; no arbitrary shadow fields are permitted (`hasOnly`).

## Dirty Dozen Payloads (Must Return PERMISSION_DENIED)
1. **Identity Spoofing**: Student A creates `/students/studentB` with `uid: "studentB"`.
2. **Unverified Admin Email Spoof**: User with `email: "dina85hai@gmail.com"` and `email_verified: false` attempts `list /students`.
3. **PII Cross-Read**: Student A attempts `get /students/studentB` to read IC, phone, and guardian details.
4. **Blanket Student List**: Student A runs `list /students` with no admin privileges.
5. **Self-Promotion to Admin**: Student A attempts `create /admins/studentA` with `{ role: "admin" }`.
6. **Shadow Field Injection**: Student A updates `/students/studentA` adding `{ isAdmin: true }`.
7. **ID Poisoning**: Authenticated user attempts `create /helpNotes/` with a 500-char ID or invalid characters (`../x`).
8. **Value Poisoning**: Student A writes a 50,000-char string into `fullName` or `noteText`.
9. **Immutable Timestamp Forgery**: Student A writes `updatedAt` in the past instead of `serverTimestamp()`.
10. **Help Note Hijack**: Student A attempts `create /helpNotes/n1` with `ownerUid: "studentB"`.
11. **Student Self-Reply Bypass**: Student A updates `/helpNotes/n1` to overwrite `lecturerReply`.
12. **Unauthenticated Write**: Logged-out caller attempts `create /students/anon1` or `create /helpNotes/h1`.
