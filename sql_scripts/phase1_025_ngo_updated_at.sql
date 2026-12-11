-- phase1_025_ngo_updated_at.sql
-- "Last updated" timestamps for NGO registrations and requests.
--
-- The API sorts the /ngo list by updated_at and writes updated_at = NOW() when an
-- admin edits an NGO. The columns were added by hand on sama_ops only, so on any
-- other schema those edits failed. This script makes the columns part of the schema:
--   1. adds the columns where missing (no existing value is changed);
--   2. gives new rows a value (DEFAULT now());
--   3. keeps the value current on every UPDATE, from any writer (trigger);
--   4. backfills requests that have no updated_at from their created_at.
-- Registered NGOs have no creation time to backfill from; they keep NULL until
-- their next edit and sort after dated rows.
--
-- Safe to run more than once. Applies to sama_ops and sama_ops_test, whichever exist.
BEGIN;

DO $$
DECLARE
    s TEXT;
BEGIN
    FOR s IN
        SELECT nspname FROM pg_namespace WHERE nspname IN ('sama_ops', 'sama_ops_test')
    LOOP
        EXECUTE format($f$
            CREATE OR REPLACE FUNCTION %I.set_updated_at()
            RETURNS TRIGGER AS $body$
            BEGIN
                NEW.updated_at := now();
                RETURN NEW;
            END;
            $body$ LANGUAGE plpgsql
        $f$, s);

        IF to_regclass(format('%I.ngo_requests', s)) IS NOT NULL THEN
            EXECUTE format('ALTER TABLE %I.ngo_requests ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT now()', s);
            EXECUTE format('ALTER TABLE %I.ngo_requests ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ', s);
            EXECUTE format('ALTER TABLE %I.ngo_requests ALTER COLUMN updated_at SET DEFAULT now()', s);
            -- Drop the trigger first so a re-run backfills from created_at, not now().
            EXECUTE format('DROP TRIGGER IF EXISTS trg_ngo_requests_updated_at ON %I.ngo_requests', s);
            EXECUTE format('UPDATE %I.ngo_requests SET updated_at = created_at WHERE updated_at IS NULL AND created_at IS NOT NULL', s);
            EXECUTE format(
                'CREATE TRIGGER trg_ngo_requests_updated_at BEFORE UPDATE ON %I.ngo_requests '
                'FOR EACH ROW EXECUTE FUNCTION %I.set_updated_at()', s, s);
        END IF;

        IF to_regclass(format('%I.external_registered_ngo', s)) IS NOT NULL THEN
            EXECUTE format('ALTER TABLE %I.external_registered_ngo ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ', s);
            EXECUTE format('ALTER TABLE %I.external_registered_ngo ALTER COLUMN updated_at SET DEFAULT now()', s);
            EXECUTE format('DROP TRIGGER IF EXISTS trg_external_registered_ngo_updated_at ON %I.external_registered_ngo', s);
            EXECUTE format(
                'CREATE TRIGGER trg_external_registered_ngo_updated_at BEFORE UPDATE ON %I.external_registered_ngo '
                'FOR EACH ROW EXECUTE FUNCTION %I.set_updated_at()', s, s);
        END IF;
    END LOOP;
END
$$;

COMMIT;
