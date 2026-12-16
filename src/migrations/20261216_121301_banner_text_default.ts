import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" ALTER COLUMN "analytics_banner_text" SET DEFAULT 'This site uses cookies from an external analytics service to understand how many people visit and which pages are helpful. Nothing you type in the appointment form is ever shared.';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" ALTER COLUMN "analytics_banner_text" SET DEFAULT 'This site uses Google Analytics cookies to understand how many people visit and which pages help. Nothing you type in the appointment form is ever sent to Google.';`)
}
