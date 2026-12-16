import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" ADD COLUMN "analytics_google_analytics_id" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "analytics_banner_text" varchar DEFAULT 'This site uses Google Analytics cookies to understand how many people visit and which pages help. Nothing you type in the appointment form is ever sent to Google.' NOT NULL;
  ALTER TABLE "site_settings" ADD COLUMN "analytics_accept_label" varchar DEFAULT 'Accept' NOT NULL;
  ALTER TABLE "site_settings" ADD COLUMN "analytics_decline_label" varchar DEFAULT 'Decline' NOT NULL;
  ALTER TABLE "site_settings" ADD COLUMN "analytics_settings_label" varchar DEFAULT 'Cookie settings' NOT NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" DROP COLUMN "analytics_google_analytics_id";
  ALTER TABLE "site_settings" DROP COLUMN "analytics_banner_text";
  ALTER TABLE "site_settings" DROP COLUMN "analytics_accept_label";
  ALTER TABLE "site_settings" DROP COLUMN "analytics_decline_label";
  ALTER TABLE "site_settings" DROP COLUMN "analytics_settings_label";`)
}
