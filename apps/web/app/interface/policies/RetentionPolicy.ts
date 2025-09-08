

export type RetentionPolicies =
    | "SYSTEM_RETENTION_POLICY"   // applied for auto-purge compliance
    | "SYSTEM_RESTORE_POLICY"     // defines restore eligibility/rules
    | "SYSTEM_AUTO_ARCHIVED"      // item archived automatically (not user)
    | "SYSTEM_MANUAL_ARCHIVED"    // item archived manually by user/admin
    | "SYSTEM_COMPLIANCE_HOLD"    // item cannot be deleted (legal hold)
    | "SYSTEM_AUDIT_LOGGED"       // item logged for audit purposes
    | "SYSTEM_PURGE_SCHEDULED"    // marked for future permanent delete
    | "SYSTEM_RESTORE_ATTEMPT"    // restore has been attempted
    | "SYSTEM_ERROR_RETRY"        // system retried archival/restore
    | "SYSTEM_GDPR_ERASURE"       // flagged for GDPR "right to be forgotten"