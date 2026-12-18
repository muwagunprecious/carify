CREATE TYPE "UserType" AS ENUM ('BUYER','DEALER','INSPECTOR','ENTHUSIAST','OTHER');
CREATE TYPE "WaitlistStatus" AS ENUM ('ACTIVE','CONTACTED','INVITED','CONVERTED');
CREATE TABLE "waitlist" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(), "reference_code" VARCHAR(20) NOT NULL,
  "full_name" VARCHAR(150) NOT NULL, "email" VARCHAR(255) NOT NULL, "phone" VARCHAR(30),
  "user_type" "UserType" NOT NULL, "primary_interest" VARCHAR(50) NOT NULL,
  "city" VARCHAR(100), "state" VARCHAR(100), "country" VARCHAR(100) NOT NULL DEFAULT 'Nigeria',
  "consent" BOOLEAN NOT NULL DEFAULT false, "consent_timestamp" TIMESTAMPTZ(6),
  "status" "WaitlistStatus" NOT NULL DEFAULT 'ACTIVE', "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "waitlist_pkey" PRIMARY KEY ("id"), CONSTRAINT "waitlist_consent_required" CHECK ("consent" = true)
);
CREATE TABLE "waitlist_activity" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(), "waitlist_id" UUID NOT NULL,
  "activity_type" VARCHAR(50) NOT NULL, "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "waitlist_activity_pkey" PRIMARY KEY ("id"), CONSTRAINT "waitlist_activity_waitlist_id_fkey" FOREIGN KEY ("waitlist_id") REFERENCES "waitlist"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "waitlist_reference_code_key" ON "waitlist"("reference_code");
CREATE UNIQUE INDEX "waitlist_email_key" ON "waitlist"("email");
CREATE INDEX "waitlist_user_type_idx" ON "waitlist"("user_type");
CREATE INDEX "waitlist_primary_interest_idx" ON "waitlist"("primary_interest");
CREATE INDEX "waitlist_created_at_idx" ON "waitlist"("created_at");
CREATE INDEX "waitlist_activity_waitlist_id_created_at_idx" ON "waitlist_activity"("waitlist_id","created_at");
