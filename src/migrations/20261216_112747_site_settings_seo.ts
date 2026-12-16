import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "site_settings_seo_profiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  ALTER TABLE "site_settings" ADD COLUMN "seo_business_name" varchar DEFAULT 'Unfolding Within by Vidhya K';
  ALTER TABLE "site_settings" ADD COLUMN "seo_full_name" varchar DEFAULT 'Vidhya K';
  ALTER TABLE "site_settings" ADD COLUMN "seo_job_title" varchar DEFAULT 'Consultant Psychologist & Therapist';
  ALTER TABLE "site_settings" ADD COLUMN "seo_qualification" varchar DEFAULT 'MSc Applied Psychology';
  ALTER TABLE "site_settings" ADD COLUMN "seo_region" varchar DEFAULT 'Kerala';
  ALTER TABLE "site_settings" ADD COLUMN "seo_country_code" varchar DEFAULT 'IN';
  ALTER TABLE "site_settings" ADD COLUMN "seo_google_verification" varchar;
  ALTER TABLE "site_settings_seo_profiles" ADD CONSTRAINT "site_settings_seo_profiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_texts" ADD CONSTRAINT "site_settings_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_settings_seo_profiles_order_idx" ON "site_settings_seo_profiles" USING btree ("_order");
  CREATE INDEX "site_settings_seo_profiles_parent_id_idx" ON "site_settings_seo_profiles" USING btree ("_parent_id");
  CREATE INDEX "site_settings_texts_order_parent" ON "site_settings_texts" USING btree ("order","parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "site_settings_seo_profiles" CASCADE;
  DROP TABLE "site_settings_texts" CASCADE;
  ALTER TABLE "site_settings" DROP COLUMN "seo_business_name";
  ALTER TABLE "site_settings" DROP COLUMN "seo_full_name";
  ALTER TABLE "site_settings" DROP COLUMN "seo_job_title";
  ALTER TABLE "site_settings" DROP COLUMN "seo_qualification";
  ALTER TABLE "site_settings" DROP COLUMN "seo_region";
  ALTER TABLE "site_settings" DROP COLUMN "seo_country_code";
  ALTER TABLE "site_settings" DROP COLUMN "seo_google_verification";`)
}
