-- Apply before deploying the feedback and referral API changes.
-- Existing feedback rows and posts from old clients have no submission ID.
ALTER TABLE feedback ADD COLUMN IF NOT EXISTS submission_id uuid;
CREATE UNIQUE INDEX IF NOT EXISTS feedback_submission_idx ON feedback (submission_id);

-- Each UUID represents an operation for one referral code, without visitor data.
CREATE TABLE IF NOT EXISTS referral_visit_requests (
    waitlist_id uuid NOT NULL REFERENCES referral_stats(waitlist_id) ON DELETE CASCADE,
    request_id  uuid NOT NULL,
    PRIMARY KEY (waitlist_id, request_id)
);
