# Security Specification - BrutaMed GOAT

## Data Invariants
- A user document must have a document ID matching the authenticated user's UID.
- A user cannot modify their own roles or admin status (except initially if registering as a first user or via admin action).
- Role-based fields like `roles.adm` are protected.
- Timestamps `criadoEm` and `atualizadoEm` must be server-validated.

## The "Dirty Dozen" Payloads

1. **Identity Spoofing**: Attempt to create a user profile with a UID that doesn't match `auth.uid`.
2. **Privilege Escalation**: A standard athlete trying to set `roles.adm = true`.
3. **Admin Lockout**: A user attempting to delete another user's profile.
4. **Data Poisoning**: Injecting a 2MB string into the `nome` field.
5. **Orphaned Write**: Trying to update a user profile that doesn't exist (path poisoning).
6. **Bypassing Validation**: Sending a profile without the `roles` object.
7. **Timestamp Fraud**: Client providing a `criadoEm` date from 2000.
8. **PII Leak**: Non-admin user trying to read all user profiles (list query without where clause).
9. **Role Modification**: An athlete trying to change their `badge` status manually.
10. **State Corruption**: Setting `pontos` to a negative number.
11. **Shadow Field**: Adding `isHacker: true` to the user document.
12. **Recursive Attack**: Deeply nested object in roles.

## The Test Runner (firestore.rules.test.ts)
(Planned for implementation if environment allows, otherwise handled by rules logic)
