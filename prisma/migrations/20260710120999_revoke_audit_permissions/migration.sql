-- Revoke app_user write permissions on AuditEvent to enforce append-only behavior
REVOKE UPDATE
ON "AuditEvent"
FROM app_user;

REVOKE DELETE
ON "AuditEvent"
FROM app_user;


