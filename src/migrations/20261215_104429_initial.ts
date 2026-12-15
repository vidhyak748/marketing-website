import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_hero_links_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_pages_hero_ornaments_placement" AS ENUM('left', 'topRight', 'bottomRight', 'baseLeft', 'baseRight');
  CREATE TYPE "public"."enum_pages_blocks_stat_tile_tone" AS ENUM('blush', 'sand', 'coral', 'apricot');
  CREATE TYPE "public"."enum_pages_blocks_feature_chip_icon" AS ENUM('flower', 'heart', 'language', 'calendar', 'online', 'person', 'people');
  CREATE TYPE "public"."enum_pages_blocks_quote_tile_tone" AS ENUM('blush', 'sand', 'coral', 'apricot');
  CREATE TYPE "public"."enum_pages_blocks_about_me_values_tone" AS ENUM('blush', 'sand', 'coral', 'apricot');
  CREATE TYPE "public"."enum_pages_blocks_areas_of_support_items_icon" AS ENUM('anxiety', 'mood', 'relationship', 'confidence', 'behaviour', 'adolescent', 'transition', 'growth');
  CREATE TYPE "public"."enum_pages_blocks_areas_of_support_items_tone" AS ENUM('blush', 'sand', 'coral', 'apricot');
  CREATE TYPE "public"."enum_pages_blocks_areas_of_support_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_services_items_icon" AS ENUM('counselling', 'support', 'adolescent', 'growth', 'behaviour');
  CREATE TYPE "public"."enum_pages_blocks_services_items_tone" AS ENUM('blush', 'sand', 'coral', 'apricot');
  CREATE TYPE "public"."enum_pages_blocks_session_timings_schedules_days" AS ENUM('mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun');
  CREATE TYPE "public"."enum_pages_blocks_session_timings_schedules_start_time" AS ENUM('06:00', '06:30', '07:00', '07:30', '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30', '23:00', '23:30');
  CREATE TYPE "public"."enum_pages_blocks_session_timings_schedules_end_time" AS ENUM('06:30', '07:00', '07:30', '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30', '23:00', '23:30', '24:00');
  CREATE TYPE "public"."enum_pages_blocks_session_timings_schedules_slot_minutes" AS ENUM('30', '45', '60', '90');
  CREATE TYPE "public"."enum_pages_blocks_session_timings_schedules_tone" AS ENUM('blush', 'sand', 'coral', 'apricot');
  CREATE TYPE "public"."enum_pages_hero_type" AS ENUM('none', 'bento');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_version_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_version_hero_links_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__pages_v_version_hero_ornaments_placement" AS ENUM('left', 'topRight', 'bottomRight', 'baseLeft', 'baseRight');
  CREATE TYPE "public"."enum__pages_v_blocks_stat_tile_tone" AS ENUM('blush', 'sand', 'coral', 'apricot');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_chip_icon" AS ENUM('flower', 'heart', 'language', 'calendar', 'online', 'person', 'people');
  CREATE TYPE "public"."enum__pages_v_blocks_quote_tile_tone" AS ENUM('blush', 'sand', 'coral', 'apricot');
  CREATE TYPE "public"."enum__pages_v_blocks_about_me_values_tone" AS ENUM('blush', 'sand', 'coral', 'apricot');
  CREATE TYPE "public"."enum__pages_v_blocks_areas_of_support_items_icon" AS ENUM('anxiety', 'mood', 'relationship', 'confidence', 'behaviour', 'adolescent', 'transition', 'growth');
  CREATE TYPE "public"."enum__pages_v_blocks_areas_of_support_items_tone" AS ENUM('blush', 'sand', 'coral', 'apricot');
  CREATE TYPE "public"."enum__pages_v_blocks_areas_of_support_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_services_items_icon" AS ENUM('counselling', 'support', 'adolescent', 'growth', 'behaviour');
  CREATE TYPE "public"."enum__pages_v_blocks_services_items_tone" AS ENUM('blush', 'sand', 'coral', 'apricot');
  CREATE TYPE "public"."enum__pages_v_blocks_session_timings_schedules_days" AS ENUM('mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun');
  CREATE TYPE "public"."enum__pages_v_blocks_session_timings_schedules_start_time" AS ENUM('06:00', '06:30', '07:00', '07:30', '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30', '23:00', '23:30');
  CREATE TYPE "public"."enum__pages_v_blocks_session_timings_schedules_end_time" AS ENUM('06:30', '07:00', '07:30', '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30', '23:00', '23:30', '24:00');
  CREATE TYPE "public"."enum__pages_v_blocks_session_timings_schedules_slot_minutes" AS ENUM('30', '45', '60', '90');
  CREATE TYPE "public"."enum__pages_v_blocks_session_timings_schedules_tone" AS ENUM('blush', 'sand', 'coral', 'apricot');
  CREATE TYPE "public"."enum__pages_v_version_hero_type" AS ENUM('none', 'bento');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_header_nav_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_footer_nav_items_link_type" AS ENUM('reference', 'custom');
  CREATE TABLE "pages_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_hero_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_hero_links_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "pages_hero_ornaments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"placement" "enum_pages_hero_ornaments_placement" DEFAULT 'left'
  );
  
  CREATE TABLE "pages_blocks_approach_tile_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar
  );
  
  CREATE TABLE "pages_blocks_approach_tile" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_stat_tile" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"tone" "enum_pages_blocks_stat_tile_tone" DEFAULT 'coral',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_feature_chip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_feature_chip_icon" DEFAULT 'flower',
  	"title" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_quote_tile" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"tone" "enum_pages_blocks_quote_tile_tone" DEFAULT 'blush',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about_me_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_about_me_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"tone" "enum_pages_blocks_about_me_values_tone" DEFAULT 'blush'
  );
  
  CREATE TABLE "pages_blocks_about_me" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar DEFAULT 'about',
  	"heading_eyebrow" varchar,
  	"heading_before" varchar,
  	"heading_emphasis" varchar,
  	"heading_after" varchar,
  	"heading_description" varchar,
  	"image_id" integer,
  	"highlight_title" varchar,
  	"highlight_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_areas_of_support_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum_pages_blocks_areas_of_support_items_icon" DEFAULT 'growth',
  	"tone" "enum_pages_blocks_areas_of_support_items_tone" DEFAULT 'blush'
  );
  
  CREATE TABLE "pages_blocks_areas_of_support" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar DEFAULT 'support',
  	"heading_eyebrow" varchar,
  	"heading_before" varchar,
  	"heading_emphasis" varchar,
  	"heading_after" varchar,
  	"heading_description" varchar,
  	"cta_text" varchar,
  	"cta_link_type" "enum_pages_blocks_areas_of_support_cta_link_type" DEFAULT 'reference',
  	"cta_link_new_tab" boolean,
  	"cta_link_url" varchar,
  	"cta_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_services_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum_pages_blocks_services_items_icon" DEFAULT 'counselling',
  	"tone" "enum_pages_blocks_services_items_tone" DEFAULT 'blush',
  	"featured" boolean DEFAULT false,
  	"featured_label" varchar
  );
  
  CREATE TABLE "pages_blocks_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar DEFAULT 'services',
  	"heading_eyebrow" varchar,
  	"heading_before" varchar,
  	"heading_emphasis" varchar,
  	"heading_after" varchar,
  	"heading_description" varchar,
  	"background_image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_session_timings_schedules_days" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_session_timings_schedules_days",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_session_timings_schedules" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"start_time" "enum_pages_blocks_session_timings_schedules_start_time" DEFAULT '11:00',
  	"end_time" "enum_pages_blocks_session_timings_schedules_end_time" DEFAULT '19:00',
  	"slot_minutes" "enum_pages_blocks_session_timings_schedules_slot_minutes" DEFAULT '60',
  	"note" varchar,
  	"tone" "enum_pages_blocks_session_timings_schedules_tone" DEFAULT 'blush'
  );
  
  CREATE TABLE "pages_blocks_session_timings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar DEFAULT 'sessions',
  	"heading_eyebrow" varchar,
  	"heading_before" varchar,
  	"heading_emphasis" varchar,
  	"heading_after" varchar,
  	"heading_description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_appointment_request_session_for_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "pages_blocks_appointment_request" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar DEFAULT 'appointment',
  	"heading_eyebrow" varchar,
  	"heading_before" varchar,
  	"heading_emphasis" varchar,
  	"heading_after" varchar,
  	"heading_description" varchar,
  	"message_template" varchar DEFAULT 'Hello {practitioner}, I would like to request a session.
  
  Name: {name}
  Day: {day}
  Time: {time}
  Session is for: {for}
  Main concern: {concern}
  Preferred language: {language}
  
  Please let me know if this slot is available. Thank you!',
  	"labels_day_legend" varchar DEFAULT 'Choose a day',
  	"labels_time_legend" varchar DEFAULT 'Choose a time',
  	"labels_time_hint" varchar DEFAULT 'Pick a day first to see the available hours.',
  	"labels_about_legend" varchar DEFAULT 'Tell Vidhya a little about you',
  	"labels_name_label" varchar DEFAULT 'Your name',
  	"labels_name_placeholder" varchar DEFAULT 'Enter your name',
  	"labels_session_for_label" varchar DEFAULT 'Session is for',
  	"labels_concern_label" varchar DEFAULT 'Main concern',
  	"labels_language_label" varchar DEFAULT 'Preferred language',
  	"labels_send_button" varchar DEFAULT 'Send request on WhatsApp',
  	"labels_copy_button" varchar DEFAULT 'Copy request',
  	"labels_copied_button" varchar DEFAULT 'Copied',
  	"labels_helper_text" varchar DEFAULT 'Opens WhatsApp with your message ready. Nothing is sent until you press send there.',
  	"messages_day_required" varchar DEFAULT 'Please choose a day.',
  	"messages_time_required" varchar DEFAULT 'Please choose a time.',
  	"messages_name_required" varchar DEFAULT 'Please enter your name.',
  	"messages_name_too_short" varchar DEFAULT 'Name should be at least 2 characters.',
  	"messages_name_too_long" varchar DEFAULT 'Name should be 60 characters or fewer.',
  	"messages_whatsapp_missing" varchar DEFAULT 'WhatsApp booking isn''t set up yet. Please use Copy request and send it to us directly.',
  	"messages_copy_failed" varchar DEFAULT 'We couldn''t copy automatically. Please select the text below and copy it yourself.',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar DEFAULT 'contact',
  	"heading_eyebrow" varchar,
  	"heading_before" varchar,
  	"heading_emphasis" varchar,
  	"heading_after" varchar,
  	"heading_description" varchar,
  	"labels_phone_label" varchar DEFAULT 'Phone',
  	"labels_call_action" varchar DEFAULT 'Call',
  	"labels_copy_phone_action" varchar DEFAULT 'Copy number',
  	"labels_email_label" varchar DEFAULT 'Email',
  	"labels_email_action" varchar DEFAULT 'Write an email',
  	"labels_copy_email_action" varchar DEFAULT 'Copy email',
  	"labels_copied_label" varchar DEFAULT 'Copied',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"hero_type" "enum_pages_hero_type" DEFAULT 'bento',
  	"hero_badge" varchar,
  	"hero_heading_eyebrow" varchar,
  	"hero_heading_before" varchar,
  	"hero_heading_emphasis" varchar,
  	"hero_heading_after" varchar,
  	"hero_heading_description" varchar,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"published_at" timestamp(3) with time zone,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer
  );
  
  CREATE TABLE "_pages_v_version_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_version_hero_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_version_hero_links_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_hero_ornaments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"placement" "enum__pages_v_version_hero_ornaments_placement" DEFAULT 'left',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_approach_tile_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_approach_tile" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stat_tile" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"tone" "enum__pages_v_blocks_stat_tile_tone" DEFAULT 'coral',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_feature_chip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_feature_chip_icon" DEFAULT 'flower',
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_quote_tile" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"tone" "enum__pages_v_blocks_quote_tile_tone" DEFAULT 'blush',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_me_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_me_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"tone" "enum__pages_v_blocks_about_me_values_tone" DEFAULT 'blush',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_me" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar DEFAULT 'about',
  	"heading_eyebrow" varchar,
  	"heading_before" varchar,
  	"heading_emphasis" varchar,
  	"heading_after" varchar,
  	"heading_description" varchar,
  	"image_id" integer,
  	"highlight_title" varchar,
  	"highlight_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_areas_of_support_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum__pages_v_blocks_areas_of_support_items_icon" DEFAULT 'growth',
  	"tone" "enum__pages_v_blocks_areas_of_support_items_tone" DEFAULT 'blush',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_areas_of_support" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar DEFAULT 'support',
  	"heading_eyebrow" varchar,
  	"heading_before" varchar,
  	"heading_emphasis" varchar,
  	"heading_after" varchar,
  	"heading_description" varchar,
  	"cta_text" varchar,
  	"cta_link_type" "enum__pages_v_blocks_areas_of_support_cta_link_type" DEFAULT 'reference',
  	"cta_link_new_tab" boolean,
  	"cta_link_url" varchar,
  	"cta_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_services_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum__pages_v_blocks_services_items_icon" DEFAULT 'counselling',
  	"tone" "enum__pages_v_blocks_services_items_tone" DEFAULT 'blush',
  	"featured" boolean DEFAULT false,
  	"featured_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar DEFAULT 'services',
  	"heading_eyebrow" varchar,
  	"heading_before" varchar,
  	"heading_emphasis" varchar,
  	"heading_after" varchar,
  	"heading_description" varchar,
  	"background_image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_session_timings_schedules_days" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_session_timings_schedules_days",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_session_timings_schedules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"start_time" "enum__pages_v_blocks_session_timings_schedules_start_time" DEFAULT '11:00',
  	"end_time" "enum__pages_v_blocks_session_timings_schedules_end_time" DEFAULT '19:00',
  	"slot_minutes" "enum__pages_v_blocks_session_timings_schedules_slot_minutes" DEFAULT '60',
  	"note" varchar,
  	"tone" "enum__pages_v_blocks_session_timings_schedules_tone" DEFAULT 'blush',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_session_timings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar DEFAULT 'sessions',
  	"heading_eyebrow" varchar,
  	"heading_before" varchar,
  	"heading_emphasis" varchar,
  	"heading_after" varchar,
  	"heading_description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_appointment_request_session_for_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_appointment_request" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar DEFAULT 'appointment',
  	"heading_eyebrow" varchar,
  	"heading_before" varchar,
  	"heading_emphasis" varchar,
  	"heading_after" varchar,
  	"heading_description" varchar,
  	"message_template" varchar DEFAULT 'Hello {practitioner}, I would like to request a session.
  
  Name: {name}
  Day: {day}
  Time: {time}
  Session is for: {for}
  Main concern: {concern}
  Preferred language: {language}
  
  Please let me know if this slot is available. Thank you!',
  	"labels_day_legend" varchar DEFAULT 'Choose a day',
  	"labels_time_legend" varchar DEFAULT 'Choose a time',
  	"labels_time_hint" varchar DEFAULT 'Pick a day first to see the available hours.',
  	"labels_about_legend" varchar DEFAULT 'Tell Vidhya a little about you',
  	"labels_name_label" varchar DEFAULT 'Your name',
  	"labels_name_placeholder" varchar DEFAULT 'Enter your name',
  	"labels_session_for_label" varchar DEFAULT 'Session is for',
  	"labels_concern_label" varchar DEFAULT 'Main concern',
  	"labels_language_label" varchar DEFAULT 'Preferred language',
  	"labels_send_button" varchar DEFAULT 'Send request on WhatsApp',
  	"labels_copy_button" varchar DEFAULT 'Copy request',
  	"labels_copied_button" varchar DEFAULT 'Copied',
  	"labels_helper_text" varchar DEFAULT 'Opens WhatsApp with your message ready. Nothing is sent until you press send there.',
  	"messages_day_required" varchar DEFAULT 'Please choose a day.',
  	"messages_time_required" varchar DEFAULT 'Please choose a time.',
  	"messages_name_required" varchar DEFAULT 'Please enter your name.',
  	"messages_name_too_short" varchar DEFAULT 'Name should be at least 2 characters.',
  	"messages_name_too_long" varchar DEFAULT 'Name should be 60 characters or fewer.',
  	"messages_whatsapp_missing" varchar DEFAULT 'WhatsApp booking isn''t set up yet. Please use Copy request and send it to us directly.',
  	"messages_copy_failed" varchar DEFAULT 'We couldn''t copy automatically. Please select the text below and copy it yourself.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar DEFAULT 'contact',
  	"heading_eyebrow" varchar,
  	"heading_before" varchar,
  	"heading_emphasis" varchar,
  	"heading_after" varchar,
  	"heading_description" varchar,
  	"labels_phone_label" varchar DEFAULT 'Phone',
  	"labels_call_action" varchar DEFAULT 'Call',
  	"labels_copy_phone_action" varchar DEFAULT 'Copy number',
  	"labels_email_label" varchar DEFAULT 'Email',
  	"labels_email_action" varchar DEFAULT 'Write an email',
  	"labels_copy_email_action" varchar DEFAULT 'Copy email',
  	"labels_copied_label" varchar DEFAULT 'Copied',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_hero_type" "enum__pages_v_version_hero_type" DEFAULT 'bento',
  	"version_hero_badge" varchar,
  	"version_hero_heading_eyebrow" varchar,
  	"version_hero_heading_before" varchar,
  	"version_hero_heading_emphasis" varchar,
  	"version_hero_heading_after" varchar,
  	"version_hero_heading_description" varchar,
  	"version_meta_title" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_description" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_pages_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_og_url" varchar,
  	"sizes_og_width" numeric,
  	"sizes_og_height" numeric,
  	"sizes_og_mime_type" varchar,
  	"sizes_og_filesize" numeric,
  	"sizes_og_filename" varchar
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"media_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "header_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_header_nav_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"brand" varchar NOT NULL,
  	"byline" varchar,
  	"logo_id" integer,
  	"cta_type" "enum_header_cta_type" DEFAULT 'reference',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "header_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer
  );
  
  CREATE TABLE "footer_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_footer_nav_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"illustration_id" integer,
  	"quote" varchar NOT NULL,
  	"crisis_note" varchar NOT NULL,
  	"crisis_phone" varchar,
  	"copyright" varchar NOT NULL,
  	"back_to_top_label" varchar DEFAULT 'Back to top' NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"practitioner_name" varchar DEFAULT 'Vidhya' NOT NULL,
  	"whatsapp_number" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "pages_hero_links" ADD CONSTRAINT "pages_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_hero_ornaments" ADD CONSTRAINT "pages_hero_ornaments_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_hero_ornaments" ADD CONSTRAINT "pages_hero_ornaments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_approach_tile_tags" ADD CONSTRAINT "pages_blocks_approach_tile_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_approach_tile"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_approach_tile" ADD CONSTRAINT "pages_blocks_approach_tile_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stat_tile" ADD CONSTRAINT "pages_blocks_stat_tile_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_chip" ADD CONSTRAINT "pages_blocks_feature_chip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quote_tile" ADD CONSTRAINT "pages_blocks_quote_tile_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_me_paragraphs" ADD CONSTRAINT "pages_blocks_about_me_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_me"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_me_values" ADD CONSTRAINT "pages_blocks_about_me_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_me"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_me" ADD CONSTRAINT "pages_blocks_about_me_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_me" ADD CONSTRAINT "pages_blocks_about_me_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_areas_of_support_items" ADD CONSTRAINT "pages_blocks_areas_of_support_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_areas_of_support"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_areas_of_support" ADD CONSTRAINT "pages_blocks_areas_of_support_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_services_items" ADD CONSTRAINT "pages_blocks_services_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_services" ADD CONSTRAINT "pages_blocks_services_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_services" ADD CONSTRAINT "pages_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_session_timings_schedules_days" ADD CONSTRAINT "pages_blocks_session_timings_schedules_days_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_session_timings_schedules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_session_timings_schedules" ADD CONSTRAINT "pages_blocks_session_timings_schedules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_session_timings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_session_timings" ADD CONSTRAINT "pages_blocks_session_timings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_appointment_request_session_for_options" ADD CONSTRAINT "pages_blocks_appointment_request_session_for_option_da2fee83_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_appointment_request"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_appointment_request" ADD CONSTRAINT "pages_blocks_appointment_request_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact" ADD CONSTRAINT "pages_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_texts" ADD CONSTRAINT "pages_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_hero_links" ADD CONSTRAINT "_pages_v_version_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_hero_ornaments" ADD CONSTRAINT "_pages_v_version_hero_ornaments_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_version_hero_ornaments" ADD CONSTRAINT "_pages_v_version_hero_ornaments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_approach_tile_tags" ADD CONSTRAINT "_pages_v_blocks_approach_tile_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_approach_tile"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_approach_tile" ADD CONSTRAINT "_pages_v_blocks_approach_tile_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stat_tile" ADD CONSTRAINT "_pages_v_blocks_stat_tile_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_chip" ADD CONSTRAINT "_pages_v_blocks_feature_chip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quote_tile" ADD CONSTRAINT "_pages_v_blocks_quote_tile_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_me_paragraphs" ADD CONSTRAINT "_pages_v_blocks_about_me_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_me"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_me_values" ADD CONSTRAINT "_pages_v_blocks_about_me_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_me"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_me" ADD CONSTRAINT "_pages_v_blocks_about_me_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_me" ADD CONSTRAINT "_pages_v_blocks_about_me_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_areas_of_support_items" ADD CONSTRAINT "_pages_v_blocks_areas_of_support_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_areas_of_support"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_areas_of_support" ADD CONSTRAINT "_pages_v_blocks_areas_of_support_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_services_items" ADD CONSTRAINT "_pages_v_blocks_services_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_services" ADD CONSTRAINT "_pages_v_blocks_services_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_services" ADD CONSTRAINT "_pages_v_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_session_timings_schedules_days" ADD CONSTRAINT "_pages_v_blocks_session_timings_schedules_days_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_session_timings_schedules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_session_timings_schedules" ADD CONSTRAINT "_pages_v_blocks_session_timings_schedules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_session_timings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_session_timings" ADD CONSTRAINT "_pages_v_blocks_session_timings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_appointment_request_session_for_options" ADD CONSTRAINT "_pages_v_blocks_appointment_request_session_for_opt_63e4da07_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_appointment_request"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_appointment_request" ADD CONSTRAINT "_pages_v_blocks_appointment_request_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact" ADD CONSTRAINT "_pages_v_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_texts" ADD CONSTRAINT "_pages_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items" ADD CONSTRAINT "header_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_nav_items" ADD CONSTRAINT "footer_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer" ADD CONSTRAINT "footer_illustration_id_media_id_fk" FOREIGN KEY ("illustration_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_hero_links_order_idx" ON "pages_hero_links" USING btree ("_order");
  CREATE INDEX "pages_hero_links_parent_id_idx" ON "pages_hero_links" USING btree ("_parent_id");
  CREATE INDEX "pages_hero_ornaments_order_idx" ON "pages_hero_ornaments" USING btree ("_order");
  CREATE INDEX "pages_hero_ornaments_parent_id_idx" ON "pages_hero_ornaments" USING btree ("_parent_id");
  CREATE INDEX "pages_hero_ornaments_image_idx" ON "pages_hero_ornaments" USING btree ("image_id");
  CREATE INDEX "pages_blocks_approach_tile_tags_order_idx" ON "pages_blocks_approach_tile_tags" USING btree ("_order");
  CREATE INDEX "pages_blocks_approach_tile_tags_parent_id_idx" ON "pages_blocks_approach_tile_tags" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_approach_tile_order_idx" ON "pages_blocks_approach_tile" USING btree ("_order");
  CREATE INDEX "pages_blocks_approach_tile_parent_id_idx" ON "pages_blocks_approach_tile" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_approach_tile_path_idx" ON "pages_blocks_approach_tile" USING btree ("_path");
  CREATE INDEX "pages_blocks_stat_tile_order_idx" ON "pages_blocks_stat_tile" USING btree ("_order");
  CREATE INDEX "pages_blocks_stat_tile_parent_id_idx" ON "pages_blocks_stat_tile" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stat_tile_path_idx" ON "pages_blocks_stat_tile" USING btree ("_path");
  CREATE INDEX "pages_blocks_feature_chip_order_idx" ON "pages_blocks_feature_chip" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_chip_parent_id_idx" ON "pages_blocks_feature_chip" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_chip_path_idx" ON "pages_blocks_feature_chip" USING btree ("_path");
  CREATE INDEX "pages_blocks_quote_tile_order_idx" ON "pages_blocks_quote_tile" USING btree ("_order");
  CREATE INDEX "pages_blocks_quote_tile_parent_id_idx" ON "pages_blocks_quote_tile" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_quote_tile_path_idx" ON "pages_blocks_quote_tile" USING btree ("_path");
  CREATE INDEX "pages_blocks_about_me_paragraphs_order_idx" ON "pages_blocks_about_me_paragraphs" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_me_paragraphs_parent_id_idx" ON "pages_blocks_about_me_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_me_values_order_idx" ON "pages_blocks_about_me_values" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_me_values_parent_id_idx" ON "pages_blocks_about_me_values" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_me_order_idx" ON "pages_blocks_about_me" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_me_parent_id_idx" ON "pages_blocks_about_me" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_me_path_idx" ON "pages_blocks_about_me" USING btree ("_path");
  CREATE INDEX "pages_blocks_about_me_image_idx" ON "pages_blocks_about_me" USING btree ("image_id");
  CREATE INDEX "pages_blocks_areas_of_support_items_order_idx" ON "pages_blocks_areas_of_support_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_areas_of_support_items_parent_id_idx" ON "pages_blocks_areas_of_support_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_areas_of_support_order_idx" ON "pages_blocks_areas_of_support" USING btree ("_order");
  CREATE INDEX "pages_blocks_areas_of_support_parent_id_idx" ON "pages_blocks_areas_of_support" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_areas_of_support_path_idx" ON "pages_blocks_areas_of_support" USING btree ("_path");
  CREATE INDEX "pages_blocks_services_items_order_idx" ON "pages_blocks_services_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_services_items_parent_id_idx" ON "pages_blocks_services_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_services_order_idx" ON "pages_blocks_services" USING btree ("_order");
  CREATE INDEX "pages_blocks_services_parent_id_idx" ON "pages_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_services_path_idx" ON "pages_blocks_services" USING btree ("_path");
  CREATE INDEX "pages_blocks_services_background_image_idx" ON "pages_blocks_services" USING btree ("background_image_id");
  CREATE INDEX "pages_blocks_session_timings_schedules_days_order_idx" ON "pages_blocks_session_timings_schedules_days" USING btree ("order");
  CREATE INDEX "pages_blocks_session_timings_schedules_days_parent_idx" ON "pages_blocks_session_timings_schedules_days" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_session_timings_schedules_order_idx" ON "pages_blocks_session_timings_schedules" USING btree ("_order");
  CREATE INDEX "pages_blocks_session_timings_schedules_parent_id_idx" ON "pages_blocks_session_timings_schedules" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_session_timings_order_idx" ON "pages_blocks_session_timings" USING btree ("_order");
  CREATE INDEX "pages_blocks_session_timings_parent_id_idx" ON "pages_blocks_session_timings" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_session_timings_path_idx" ON "pages_blocks_session_timings" USING btree ("_path");
  CREATE INDEX "pages_blocks_appointment_request_session_for_options_order_idx" ON "pages_blocks_appointment_request_session_for_options" USING btree ("_order");
  CREATE INDEX "pages_blocks_appointment_request_session_for_optio_f03e8927_idx" ON "pages_blocks_appointment_request_session_for_options" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_appointment_request_order_idx" ON "pages_blocks_appointment_request" USING btree ("_order");
  CREATE INDEX "pages_blocks_appointment_request_parent_id_idx" ON "pages_blocks_appointment_request" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_appointment_request_path_idx" ON "pages_blocks_appointment_request" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_order_idx" ON "pages_blocks_contact" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_parent_id_idx" ON "pages_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_path_idx" ON "pages_blocks_contact" USING btree ("_path");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_texts_order_parent" ON "pages_texts" USING btree ("order","parent_id");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_pages_id_idx" ON "pages_rels" USING btree ("pages_id");
  CREATE INDEX "_pages_v_version_hero_links_order_idx" ON "_pages_v_version_hero_links" USING btree ("_order");
  CREATE INDEX "_pages_v_version_hero_links_parent_id_idx" ON "_pages_v_version_hero_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_hero_ornaments_order_idx" ON "_pages_v_version_hero_ornaments" USING btree ("_order");
  CREATE INDEX "_pages_v_version_hero_ornaments_parent_id_idx" ON "_pages_v_version_hero_ornaments" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_hero_ornaments_image_idx" ON "_pages_v_version_hero_ornaments" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_approach_tile_tags_order_idx" ON "_pages_v_blocks_approach_tile_tags" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_approach_tile_tags_parent_id_idx" ON "_pages_v_blocks_approach_tile_tags" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_approach_tile_order_idx" ON "_pages_v_blocks_approach_tile" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_approach_tile_parent_id_idx" ON "_pages_v_blocks_approach_tile" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_approach_tile_path_idx" ON "_pages_v_blocks_approach_tile" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_stat_tile_order_idx" ON "_pages_v_blocks_stat_tile" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stat_tile_parent_id_idx" ON "_pages_v_blocks_stat_tile" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stat_tile_path_idx" ON "_pages_v_blocks_stat_tile" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_feature_chip_order_idx" ON "_pages_v_blocks_feature_chip" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_feature_chip_parent_id_idx" ON "_pages_v_blocks_feature_chip" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_chip_path_idx" ON "_pages_v_blocks_feature_chip" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_quote_tile_order_idx" ON "_pages_v_blocks_quote_tile" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_quote_tile_parent_id_idx" ON "_pages_v_blocks_quote_tile" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_quote_tile_path_idx" ON "_pages_v_blocks_quote_tile" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_me_paragraphs_order_idx" ON "_pages_v_blocks_about_me_paragraphs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_me_paragraphs_parent_id_idx" ON "_pages_v_blocks_about_me_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_me_values_order_idx" ON "_pages_v_blocks_about_me_values" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_me_values_parent_id_idx" ON "_pages_v_blocks_about_me_values" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_me_order_idx" ON "_pages_v_blocks_about_me" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_me_parent_id_idx" ON "_pages_v_blocks_about_me" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_me_path_idx" ON "_pages_v_blocks_about_me" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_me_image_idx" ON "_pages_v_blocks_about_me" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_areas_of_support_items_order_idx" ON "_pages_v_blocks_areas_of_support_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_areas_of_support_items_parent_id_idx" ON "_pages_v_blocks_areas_of_support_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_areas_of_support_order_idx" ON "_pages_v_blocks_areas_of_support" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_areas_of_support_parent_id_idx" ON "_pages_v_blocks_areas_of_support" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_areas_of_support_path_idx" ON "_pages_v_blocks_areas_of_support" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_services_items_order_idx" ON "_pages_v_blocks_services_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_services_items_parent_id_idx" ON "_pages_v_blocks_services_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_services_order_idx" ON "_pages_v_blocks_services" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_services_parent_id_idx" ON "_pages_v_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_services_path_idx" ON "_pages_v_blocks_services" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_services_background_image_idx" ON "_pages_v_blocks_services" USING btree ("background_image_id");
  CREATE INDEX "_pages_v_blocks_session_timings_schedules_days_order_idx" ON "_pages_v_blocks_session_timings_schedules_days" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_session_timings_schedules_days_parent_idx" ON "_pages_v_blocks_session_timings_schedules_days" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_session_timings_schedules_order_idx" ON "_pages_v_blocks_session_timings_schedules" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_session_timings_schedules_parent_id_idx" ON "_pages_v_blocks_session_timings_schedules" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_session_timings_order_idx" ON "_pages_v_blocks_session_timings" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_session_timings_parent_id_idx" ON "_pages_v_blocks_session_timings" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_session_timings_path_idx" ON "_pages_v_blocks_session_timings" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_appointment_request_session_for_op_8d249b5f_idx" ON "_pages_v_blocks_appointment_request_session_for_options" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_appointment_request_session_for_op_62af8813_idx" ON "_pages_v_blocks_appointment_request_session_for_options" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_appointment_request_order_idx" ON "_pages_v_blocks_appointment_request" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_appointment_request_parent_id_idx" ON "_pages_v_blocks_appointment_request" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_appointment_request_path_idx" ON "_pages_v_blocks_appointment_request" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_order_idx" ON "_pages_v_blocks_contact" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_parent_id_idx" ON "_pages_v_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_path_idx" ON "_pages_v_blocks_contact" USING btree ("_path");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "_pages_v_texts_order_parent" ON "_pages_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_pages_id_idx" ON "_pages_v_rels" USING btree ("pages_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_og_sizes_og_filename_idx" ON "media" USING btree ("sizes_og_filename");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "header_nav_items_order_idx" ON "header_nav_items" USING btree ("_order");
  CREATE INDEX "header_nav_items_parent_id_idx" ON "header_nav_items" USING btree ("_parent_id");
  CREATE INDEX "header_logo_idx" ON "header" USING btree ("logo_id");
  CREATE INDEX "header_rels_order_idx" ON "header_rels" USING btree ("order");
  CREATE INDEX "header_rels_parent_idx" ON "header_rels" USING btree ("parent_id");
  CREATE INDEX "header_rels_path_idx" ON "header_rels" USING btree ("path");
  CREATE INDEX "header_rels_pages_id_idx" ON "header_rels" USING btree ("pages_id");
  CREATE INDEX "footer_nav_items_order_idx" ON "footer_nav_items" USING btree ("_order");
  CREATE INDEX "footer_nav_items_parent_id_idx" ON "footer_nav_items" USING btree ("_parent_id");
  CREATE INDEX "footer_illustration_idx" ON "footer" USING btree ("illustration_id");
  CREATE INDEX "footer_rels_order_idx" ON "footer_rels" USING btree ("order");
  CREATE INDEX "footer_rels_parent_idx" ON "footer_rels" USING btree ("parent_id");
  CREATE INDEX "footer_rels_path_idx" ON "footer_rels" USING btree ("path");
  CREATE INDEX "footer_rels_pages_id_idx" ON "footer_rels" USING btree ("pages_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_hero_links" CASCADE;
  DROP TABLE "pages_hero_ornaments" CASCADE;
  DROP TABLE "pages_blocks_approach_tile_tags" CASCADE;
  DROP TABLE "pages_blocks_approach_tile" CASCADE;
  DROP TABLE "pages_blocks_stat_tile" CASCADE;
  DROP TABLE "pages_blocks_feature_chip" CASCADE;
  DROP TABLE "pages_blocks_quote_tile" CASCADE;
  DROP TABLE "pages_blocks_about_me_paragraphs" CASCADE;
  DROP TABLE "pages_blocks_about_me_values" CASCADE;
  DROP TABLE "pages_blocks_about_me" CASCADE;
  DROP TABLE "pages_blocks_areas_of_support_items" CASCADE;
  DROP TABLE "pages_blocks_areas_of_support" CASCADE;
  DROP TABLE "pages_blocks_services_items" CASCADE;
  DROP TABLE "pages_blocks_services" CASCADE;
  DROP TABLE "pages_blocks_session_timings_schedules_days" CASCADE;
  DROP TABLE "pages_blocks_session_timings_schedules" CASCADE;
  DROP TABLE "pages_blocks_session_timings" CASCADE;
  DROP TABLE "pages_blocks_appointment_request_session_for_options" CASCADE;
  DROP TABLE "pages_blocks_appointment_request" CASCADE;
  DROP TABLE "pages_blocks_contact" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_texts" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_version_hero_links" CASCADE;
  DROP TABLE "_pages_v_version_hero_ornaments" CASCADE;
  DROP TABLE "_pages_v_blocks_approach_tile_tags" CASCADE;
  DROP TABLE "_pages_v_blocks_approach_tile" CASCADE;
  DROP TABLE "_pages_v_blocks_stat_tile" CASCADE;
  DROP TABLE "_pages_v_blocks_feature_chip" CASCADE;
  DROP TABLE "_pages_v_blocks_quote_tile" CASCADE;
  DROP TABLE "_pages_v_blocks_about_me_paragraphs" CASCADE;
  DROP TABLE "_pages_v_blocks_about_me_values" CASCADE;
  DROP TABLE "_pages_v_blocks_about_me" CASCADE;
  DROP TABLE "_pages_v_blocks_areas_of_support_items" CASCADE;
  DROP TABLE "_pages_v_blocks_areas_of_support" CASCADE;
  DROP TABLE "_pages_v_blocks_services_items" CASCADE;
  DROP TABLE "_pages_v_blocks_services" CASCADE;
  DROP TABLE "_pages_v_blocks_session_timings_schedules_days" CASCADE;
  DROP TABLE "_pages_v_blocks_session_timings_schedules" CASCADE;
  DROP TABLE "_pages_v_blocks_session_timings" CASCADE;
  DROP TABLE "_pages_v_blocks_appointment_request_session_for_options" CASCADE;
  DROP TABLE "_pages_v_blocks_appointment_request" CASCADE;
  DROP TABLE "_pages_v_blocks_contact" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_texts" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "header_nav_items" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "header_rels" CASCADE;
  DROP TABLE "footer_nav_items" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_rels" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TYPE "public"."enum_pages_hero_links_link_type";
  DROP TYPE "public"."enum_pages_hero_links_link_appearance";
  DROP TYPE "public"."enum_pages_hero_ornaments_placement";
  DROP TYPE "public"."enum_pages_blocks_stat_tile_tone";
  DROP TYPE "public"."enum_pages_blocks_feature_chip_icon";
  DROP TYPE "public"."enum_pages_blocks_quote_tile_tone";
  DROP TYPE "public"."enum_pages_blocks_about_me_values_tone";
  DROP TYPE "public"."enum_pages_blocks_areas_of_support_items_icon";
  DROP TYPE "public"."enum_pages_blocks_areas_of_support_items_tone";
  DROP TYPE "public"."enum_pages_blocks_areas_of_support_cta_link_type";
  DROP TYPE "public"."enum_pages_blocks_services_items_icon";
  DROP TYPE "public"."enum_pages_blocks_services_items_tone";
  DROP TYPE "public"."enum_pages_blocks_session_timings_schedules_days";
  DROP TYPE "public"."enum_pages_blocks_session_timings_schedules_start_time";
  DROP TYPE "public"."enum_pages_blocks_session_timings_schedules_end_time";
  DROP TYPE "public"."enum_pages_blocks_session_timings_schedules_slot_minutes";
  DROP TYPE "public"."enum_pages_blocks_session_timings_schedules_tone";
  DROP TYPE "public"."enum_pages_hero_type";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_version_hero_links_link_type";
  DROP TYPE "public"."enum__pages_v_version_hero_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_version_hero_ornaments_placement";
  DROP TYPE "public"."enum__pages_v_blocks_stat_tile_tone";
  DROP TYPE "public"."enum__pages_v_blocks_feature_chip_icon";
  DROP TYPE "public"."enum__pages_v_blocks_quote_tile_tone";
  DROP TYPE "public"."enum__pages_v_blocks_about_me_values_tone";
  DROP TYPE "public"."enum__pages_v_blocks_areas_of_support_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_areas_of_support_items_tone";
  DROP TYPE "public"."enum__pages_v_blocks_areas_of_support_cta_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_services_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_services_items_tone";
  DROP TYPE "public"."enum__pages_v_blocks_session_timings_schedules_days";
  DROP TYPE "public"."enum__pages_v_blocks_session_timings_schedules_start_time";
  DROP TYPE "public"."enum__pages_v_blocks_session_timings_schedules_end_time";
  DROP TYPE "public"."enum__pages_v_blocks_session_timings_schedules_slot_minutes";
  DROP TYPE "public"."enum__pages_v_blocks_session_timings_schedules_tone";
  DROP TYPE "public"."enum__pages_v_version_hero_type";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_header_nav_items_link_type";
  DROP TYPE "public"."enum_header_cta_type";
  DROP TYPE "public"."enum_footer_nav_items_link_type";`)
}
