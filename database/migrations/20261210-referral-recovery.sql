-- Apply after the mail-outbox migration and before deploying recovery.
CREATE TABLE IF NOT EXISTS referral_recovery (
    waitlist_id uuid PRIMARY KEY REFERENCES waitlist(id) ON DELETE CASCADE,
    challenge_id uuid NOT NULL UNIQUE DEFAULT gen_random_uuid(),
    expires_at timestamptz NOT NULL DEFAULT (now() + interval '15 minutes'),
    used_at timestamptz
);

-- Changing or erasing an address revokes its outstanding recovery.
CREATE OR REPLACE FUNCTION revoke_referral_recovery_on_email_change() RETURNS trigger AS $$
BEGIN
    IF TG_OP = 'UPDATE' THEN
        IF lower(NEW.email) = lower(OLD.email) THEN
            RETURN NEW;
        END IF;
    END IF;
    DELETE FROM referral_recovery WHERE waitlist_id = OLD.id;
    IF TG_OP = 'DELETE' THEN
        RETURN OLD;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS revoke_referral_recovery ON waitlist;
CREATE TRIGGER revoke_referral_recovery
    BEFORE UPDATE OF email OR DELETE ON waitlist
    FOR EACH ROW EXECUTE FUNCTION revoke_referral_recovery_on_email_change();
