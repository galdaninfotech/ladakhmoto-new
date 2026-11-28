import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_ultimate_adventures_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_ultimate_adventures_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ultimate_adventures_accommodation" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ultimate_adventures_meal" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ultimate_adventures_overview_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ultimate_adventures_itineraries_accommodation" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ultimate_adventures_itineraries_meal" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ultimate_adventures_itineraries" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ultimate_adventures_dates" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ultimate_adventures_cost" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ultimate_adventures_populated_authors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ultimate_adventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ultimate_adventures_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ultimate_adventures_v_version_accommodation" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ultimate_adventures_v_version_meal" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ultimate_adventures_v_version_overview_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ultimate_adventures_v_version_itineraries_accommodation" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ultimate_adventures_v_version_itineraries_meal" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ultimate_adventures_v_version_itineraries" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ultimate_adventures_v_version_dates" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ultimate_adventures_v_version_cost" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ultimate_adventures_v_version_populated_authors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ultimate_adventures_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ultimate_adventures_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "inclusion_exclusion_ultimate_adventure_inclusions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "inclusion_exclusion_ultimate_adventure_exclusions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "inclusion_exclusion_ultimate_adventure" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_ultimate_adventures_block" CASCADE;
  DROP TABLE "_pages_v_blocks_ultimate_adventures_block" CASCADE;
  DROP TABLE "ultimate_adventures_accommodation" CASCADE;
  DROP TABLE "ultimate_adventures_meal" CASCADE;
  DROP TABLE "ultimate_adventures_overview_gallery" CASCADE;
  DROP TABLE "ultimate_adventures_itineraries_accommodation" CASCADE;
  DROP TABLE "ultimate_adventures_itineraries_meal" CASCADE;
  DROP TABLE "ultimate_adventures_itineraries" CASCADE;
  DROP TABLE "ultimate_adventures_dates" CASCADE;
  DROP TABLE "ultimate_adventures_cost" CASCADE;
  DROP TABLE "ultimate_adventures_populated_authors" CASCADE;
  DROP TABLE "ultimate_adventures" CASCADE;
  DROP TABLE "ultimate_adventures_rels" CASCADE;
  DROP TABLE "_ultimate_adventures_v_version_accommodation" CASCADE;
  DROP TABLE "_ultimate_adventures_v_version_meal" CASCADE;
  DROP TABLE "_ultimate_adventures_v_version_overview_gallery" CASCADE;
  DROP TABLE "_ultimate_adventures_v_version_itineraries_accommodation" CASCADE;
  DROP TABLE "_ultimate_adventures_v_version_itineraries_meal" CASCADE;
  DROP TABLE "_ultimate_adventures_v_version_itineraries" CASCADE;
  DROP TABLE "_ultimate_adventures_v_version_dates" CASCADE;
  DROP TABLE "_ultimate_adventures_v_version_cost" CASCADE;
  DROP TABLE "_ultimate_adventures_v_version_populated_authors" CASCADE;
  DROP TABLE "_ultimate_adventures_v" CASCADE;
  DROP TABLE "_ultimate_adventures_v_rels" CASCADE;
  DROP TABLE "inclusion_exclusion_ultimate_adventure_inclusions" CASCADE;
  DROP TABLE "inclusion_exclusion_ultimate_adventure_exclusions" CASCADE;
  DROP TABLE "inclusion_exclusion_ultimate_adventure" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_ultimate_adventures_fk";
  
  DROP INDEX IF EXISTS "payload_locked_documents_rels_ultimate_adventures_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "ultimate_adventures_id";
  DROP TYPE "public"."enum_ultimate_adventures_accommodation";
  DROP TYPE "public"."enum_ultimate_adventures_meal";
  DROP TYPE "public"."enum_ultimate_adventures_itineraries_accommodation";
  DROP TYPE "public"."enum_ultimate_adventures_itineraries_meal";
  DROP TYPE "public"."enum_ultimate_adventures_itineraries_difficulty";
  DROP TYPE "public"."enum_ultimate_adventures_dates_status";
  DROP TYPE "public"."enum_ultimate_adventures_cost_travel_mode";
  DROP TYPE "public"."enum_ultimate_adventures_cost_vehicle_provided";
  DROP TYPE "public"."enum_ultimate_adventures_difficulty";
  DROP TYPE "public"."enum_ultimate_adventures_status";
  DROP TYPE "public"."enum__ultimate_adventures_v_version_accommodation";
  DROP TYPE "public"."enum__ultimate_adventures_v_version_meal";
  DROP TYPE "public"."enum__ultimate_adventures_v_version_itineraries_accommodation";
  DROP TYPE "public"."enum__ultimate_adventures_v_version_itineraries_meal";
  DROP TYPE "public"."enum__ultimate_adventures_v_version_itineraries_difficulty";
  DROP TYPE "public"."enum__ultimate_adventures_v_version_dates_status";
  DROP TYPE "public"."enum__ultimate_adventures_v_version_cost_travel_mode";
  DROP TYPE "public"."enum__ultimate_adventures_v_version_cost_vehicle_provided";
  DROP TYPE "public"."enum__ultimate_adventures_v_version_difficulty";
  DROP TYPE "public"."enum__ultimate_adventures_v_version_status";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_ultimate_adventures_accommodation" AS ENUM('hotel', 'resort', 'camp', 'home-stay', 'gh', 'cottage');
  CREATE TYPE "public"."enum_ultimate_adventures_meal" AS ENUM('breakfast', 'lunch', 'dinner');
  CREATE TYPE "public"."enum_ultimate_adventures_itineraries_accommodation" AS ENUM('camp', 'cottage', 'hotel', 'home-stay', 'resort', 'gh');
  CREATE TYPE "public"."enum_ultimate_adventures_itineraries_meal" AS ENUM('breakfast', 'lunch', 'dinner');
  CREATE TYPE "public"."enum_ultimate_adventures_itineraries_difficulty" AS ENUM('easy', 'medium', 'hard');
  CREATE TYPE "public"."enum_ultimate_adventures_dates_status" AS ENUM('open', 'closing-soon', 'closed');
  CREATE TYPE "public"."enum_ultimate_adventures_cost_travel_mode" AS ENUM('own-bike', 'solo-rider', 'dual-ride', 'seat-in-backup-vehicle', 'suv');
  CREATE TYPE "public"."enum_ultimate_adventures_cost_vehicle_provided" AS ENUM('own-bike', 'himalayan-411-bs6', 'himalayan-452-bs6', 'isuzu-camper', 'innova-xylo');
  CREATE TYPE "public"."enum_ultimate_adventures_difficulty" AS ENUM('easy', 'medium', 'hard');
  CREATE TYPE "public"."enum_ultimate_adventures_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__ultimate_adventures_v_version_accommodation" AS ENUM('hotel', 'resort', 'camp', 'home-stay', 'gh', 'cottage');
  CREATE TYPE "public"."enum__ultimate_adventures_v_version_meal" AS ENUM('breakfast', 'lunch', 'dinner');
  CREATE TYPE "public"."enum__ultimate_adventures_v_version_itineraries_accommodation" AS ENUM('camp', 'cottage', 'hotel', 'home-stay', 'resort', 'gh');
  CREATE TYPE "public"."enum__ultimate_adventures_v_version_itineraries_meal" AS ENUM('breakfast', 'lunch', 'dinner');
  CREATE TYPE "public"."enum__ultimate_adventures_v_version_itineraries_difficulty" AS ENUM('easy', 'medium', 'hard');
  CREATE TYPE "public"."enum__ultimate_adventures_v_version_dates_status" AS ENUM('open', 'closing-soon', 'closed');
  CREATE TYPE "public"."enum__ultimate_adventures_v_version_cost_travel_mode" AS ENUM('own-bike', 'solo-rider', 'dual-ride', 'seat-in-backup-vehicle', 'suv');
  CREATE TYPE "public"."enum__ultimate_adventures_v_version_cost_vehicle_provided" AS ENUM('own-bike', 'himalayan-411-bs6', 'himalayan-452-bs6', 'isuzu-camper', 'innova-xylo');
  CREATE TYPE "public"."enum__ultimate_adventures_v_version_difficulty" AS ENUM('easy', 'medium', 'hard');
  CREATE TYPE "public"."enum__ultimate_adventures_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "pages_blocks_ultimate_adventures_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"title" varchar,
  	"subtitle" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_ultimate_adventures_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"title" varchar,
  	"subtitle" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "ultimate_adventures_accommodation" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_ultimate_adventures_accommodation",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "ultimate_adventures_meal" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_ultimate_adventures_meal",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "ultimate_adventures_overview_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "ultimate_adventures_itineraries_accommodation" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_ultimate_adventures_itineraries_accommodation",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "ultimate_adventures_itineraries_meal" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_ultimate_adventures_itineraries_meal",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "ultimate_adventures_itineraries" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"duration" varchar,
  	"distance" varchar,
  	"highest_peak" varchar,
  	"difficulty" "enum_ultimate_adventures_itineraries_difficulty" DEFAULT 'easy',
  	"media_id" integer,
  	"activity" varchar,
  	"description" varchar,
  	"overnight" varchar,
  	"hotel_id" integer
  );
  
  CREATE TABLE "ultimate_adventures_dates" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"start" timestamp(3) with time zone,
  	"end" timestamp(3) with time zone,
  	"status" "enum_ultimate_adventures_dates_status"
  );
  
  CREATE TABLE "ultimate_adventures_cost" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"travel_mode" "enum_ultimate_adventures_cost_travel_mode",
  	"vehicle_provided" "enum_ultimate_adventures_cost_vehicle_provided",
  	"cost_per_person" numeric
  );
  
  CREATE TABLE "ultimate_adventures_populated_authors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "ultimate_adventures" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"hero_image_id" integer,
  	"home_image_id" integer,
  	"description" jsonb,
  	"summary" jsonb,
  	"duration" varchar,
  	"distance" varchar,
  	"highest_peak" varchar,
  	"difficulty" "enum_ultimate_adventures_difficulty" DEFAULT 'easy',
  	"overview_image_id" integer,
  	"overview_video_url" varchar,
  	"overview_video_video_id" integer,
  	"overview_map" varchar,
  	"private_room_upgrade" varchar,
  	"bike_upgrade" varchar,
  	"is_featured" boolean DEFAULT false,
  	"order" numeric,
  	"start_end_city" varchar,
  	"min_cost" varchar,
  	"cut_out_cost" varchar,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"published_at" timestamp(3) with time zone,
  	"slug" varchar,
  	"slug_lock" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_ultimate_adventures_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "ultimate_adventures_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"highlights_id" integer,
  	"users_id" integer,
  	"categories_id" integer,
  	"locations_id" integer
  );
  
  CREATE TABLE "_ultimate_adventures_v_version_accommodation" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__ultimate_adventures_v_version_accommodation",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_ultimate_adventures_v_version_meal" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__ultimate_adventures_v_version_meal",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_ultimate_adventures_v_version_overview_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ultimate_adventures_v_version_itineraries_accommodation" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__ultimate_adventures_v_version_itineraries_accommodation",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_ultimate_adventures_v_version_itineraries_meal" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__ultimate_adventures_v_version_itineraries_meal",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_ultimate_adventures_v_version_itineraries" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"duration" varchar,
  	"distance" varchar,
  	"highest_peak" varchar,
  	"difficulty" "enum__ultimate_adventures_v_version_itineraries_difficulty" DEFAULT 'easy',
  	"media_id" integer,
  	"activity" varchar,
  	"description" varchar,
  	"overnight" varchar,
  	"hotel_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ultimate_adventures_v_version_dates" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"start" timestamp(3) with time zone,
  	"end" timestamp(3) with time zone,
  	"status" "enum__ultimate_adventures_v_version_dates_status",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ultimate_adventures_v_version_cost" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"travel_mode" "enum__ultimate_adventures_v_version_cost_travel_mode",
  	"vehicle_provided" "enum__ultimate_adventures_v_version_cost_vehicle_provided",
  	"cost_per_person" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ultimate_adventures_v_version_populated_authors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"name" varchar
  );
  
  CREATE TABLE "_ultimate_adventures_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_hero_image_id" integer,
  	"version_home_image_id" integer,
  	"version_description" jsonb,
  	"version_summary" jsonb,
  	"version_duration" varchar,
  	"version_distance" varchar,
  	"version_highest_peak" varchar,
  	"version_difficulty" "enum__ultimate_adventures_v_version_difficulty" DEFAULT 'easy',
  	"version_overview_image_id" integer,
  	"version_overview_video_url" varchar,
  	"version_overview_video_video_id" integer,
  	"version_overview_map" varchar,
  	"version_private_room_upgrade" varchar,
  	"version_bike_upgrade" varchar,
  	"version_is_featured" boolean DEFAULT false,
  	"version_order" numeric,
  	"version_start_end_city" varchar,
  	"version_min_cost" varchar,
  	"version_cut_out_cost" varchar,
  	"version_meta_title" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_description" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_slug" varchar,
  	"version_slug_lock" boolean DEFAULT true,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__ultimate_adventures_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_ultimate_adventures_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"highlights_id" integer,
  	"users_id" integer,
  	"categories_id" integer,
  	"locations_id" integer
  );
  
  CREATE TABLE "inclusion_exclusion_ultimate_adventure_inclusions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"inclusion" varchar
  );
  
  CREATE TABLE "inclusion_exclusion_ultimate_adventure_exclusions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"exclusion" varchar
  );
  
  CREATE TABLE "inclusion_exclusion_ultimate_adventure" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "ultimate_adventures_id" integer;
  ALTER TABLE "pages_blocks_ultimate_adventures_block" ADD CONSTRAINT "pages_blocks_ultimate_adventures_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_ultimate_adventures_block" ADD CONSTRAINT "_pages_v_blocks_ultimate_adventures_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_accommodation" ADD CONSTRAINT "ultimate_adventures_accommodation_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."ultimate_adventures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_meal" ADD CONSTRAINT "ultimate_adventures_meal_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."ultimate_adventures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_overview_gallery" ADD CONSTRAINT "ultimate_adventures_overview_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_overview_gallery" ADD CONSTRAINT "ultimate_adventures_overview_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ultimate_adventures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_itineraries_accommodation" ADD CONSTRAINT "ultimate_adventures_itineraries_accommodation_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."ultimate_adventures_itineraries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_itineraries_meal" ADD CONSTRAINT "ultimate_adventures_itineraries_meal_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."ultimate_adventures_itineraries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_itineraries" ADD CONSTRAINT "ultimate_adventures_itineraries_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_itineraries" ADD CONSTRAINT "ultimate_adventures_itineraries_hotel_id_hotels_id_fk" FOREIGN KEY ("hotel_id") REFERENCES "public"."hotels"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_itineraries" ADD CONSTRAINT "ultimate_adventures_itineraries_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ultimate_adventures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_dates" ADD CONSTRAINT "ultimate_adventures_dates_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ultimate_adventures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_cost" ADD CONSTRAINT "ultimate_adventures_cost_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ultimate_adventures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_populated_authors" ADD CONSTRAINT "ultimate_adventures_populated_authors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ultimate_adventures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ultimate_adventures" ADD CONSTRAINT "ultimate_adventures_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ultimate_adventures" ADD CONSTRAINT "ultimate_adventures_home_image_id_media_id_fk" FOREIGN KEY ("home_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ultimate_adventures" ADD CONSTRAINT "ultimate_adventures_overview_image_id_media_id_fk" FOREIGN KEY ("overview_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ultimate_adventures" ADD CONSTRAINT "ultimate_adventures_overview_video_video_id_media_id_fk" FOREIGN KEY ("overview_video_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ultimate_adventures" ADD CONSTRAINT "ultimate_adventures_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_rels" ADD CONSTRAINT "ultimate_adventures_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."ultimate_adventures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_rels" ADD CONSTRAINT "ultimate_adventures_rels_highlights_fk" FOREIGN KEY ("highlights_id") REFERENCES "public"."highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_rels" ADD CONSTRAINT "ultimate_adventures_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_rels" ADD CONSTRAINT "ultimate_adventures_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ultimate_adventures_rels" ADD CONSTRAINT "ultimate_adventures_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_version_accommodation" ADD CONSTRAINT "_ultimate_adventures_v_version_accommodation_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_ultimate_adventures_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_version_meal" ADD CONSTRAINT "_ultimate_adventures_v_version_meal_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_ultimate_adventures_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_version_overview_gallery" ADD CONSTRAINT "_ultimate_adventures_v_version_overview_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_version_overview_gallery" ADD CONSTRAINT "_ultimate_adventures_v_version_overview_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ultimate_adventures_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_version_itineraries_accommodation" ADD CONSTRAINT "_ultimate_adventures_v_version_itineraries_accommodation_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_ultimate_adventures_v_version_itineraries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_version_itineraries_meal" ADD CONSTRAINT "_ultimate_adventures_v_version_itineraries_meal_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_ultimate_adventures_v_version_itineraries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_version_itineraries" ADD CONSTRAINT "_ultimate_adventures_v_version_itineraries_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_version_itineraries" ADD CONSTRAINT "_ultimate_adventures_v_version_itineraries_hotel_id_hotels_id_fk" FOREIGN KEY ("hotel_id") REFERENCES "public"."hotels"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_version_itineraries" ADD CONSTRAINT "_ultimate_adventures_v_version_itineraries_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ultimate_adventures_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_version_dates" ADD CONSTRAINT "_ultimate_adventures_v_version_dates_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ultimate_adventures_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_version_cost" ADD CONSTRAINT "_ultimate_adventures_v_version_cost_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ultimate_adventures_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_version_populated_authors" ADD CONSTRAINT "_ultimate_adventures_v_version_populated_authors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ultimate_adventures_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v" ADD CONSTRAINT "_ultimate_adventures_v_parent_id_ultimate_adventures_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."ultimate_adventures"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v" ADD CONSTRAINT "_ultimate_adventures_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v" ADD CONSTRAINT "_ultimate_adventures_v_version_home_image_id_media_id_fk" FOREIGN KEY ("version_home_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v" ADD CONSTRAINT "_ultimate_adventures_v_version_overview_image_id_media_id_fk" FOREIGN KEY ("version_overview_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v" ADD CONSTRAINT "_ultimate_adventures_v_version_overview_video_video_id_media_id_fk" FOREIGN KEY ("version_overview_video_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v" ADD CONSTRAINT "_ultimate_adventures_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_rels" ADD CONSTRAINT "_ultimate_adventures_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_ultimate_adventures_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_rels" ADD CONSTRAINT "_ultimate_adventures_v_rels_highlights_fk" FOREIGN KEY ("highlights_id") REFERENCES "public"."highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_rels" ADD CONSTRAINT "_ultimate_adventures_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_rels" ADD CONSTRAINT "_ultimate_adventures_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_rels" ADD CONSTRAINT "_ultimate_adventures_v_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "inclusion_exclusion_ultimate_adventure_inclusions" ADD CONSTRAINT "inclusion_exclusion_ultimate_adventure_inclusions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."inclusion_exclusion_ultimate_adventure"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "inclusion_exclusion_ultimate_adventure_exclusions" ADD CONSTRAINT "inclusion_exclusion_ultimate_adventure_exclusions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."inclusion_exclusion_ultimate_adventure"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_ultimate_adventures_block_order_idx" ON "pages_blocks_ultimate_adventures_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_ultimate_adventures_block_parent_id_idx" ON "pages_blocks_ultimate_adventures_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_ultimate_adventures_block_path_idx" ON "pages_blocks_ultimate_adventures_block" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_ultimate_adventures_block_order_idx" ON "_pages_v_blocks_ultimate_adventures_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_ultimate_adventures_block_parent_id_idx" ON "_pages_v_blocks_ultimate_adventures_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_ultimate_adventures_block_path_idx" ON "_pages_v_blocks_ultimate_adventures_block" USING btree ("_path");
  CREATE INDEX "ultimate_adventures_accommodation_order_idx" ON "ultimate_adventures_accommodation" USING btree ("order");
  CREATE INDEX "ultimate_adventures_accommodation_parent_idx" ON "ultimate_adventures_accommodation" USING btree ("parent_id");
  CREATE INDEX "ultimate_adventures_meal_order_idx" ON "ultimate_adventures_meal" USING btree ("order");
  CREATE INDEX "ultimate_adventures_meal_parent_idx" ON "ultimate_adventures_meal" USING btree ("parent_id");
  CREATE INDEX "ultimate_adventures_overview_gallery_order_idx" ON "ultimate_adventures_overview_gallery" USING btree ("_order");
  CREATE INDEX "ultimate_adventures_overview_gallery_parent_id_idx" ON "ultimate_adventures_overview_gallery" USING btree ("_parent_id");
  CREATE INDEX "ultimate_adventures_overview_gallery_image_idx" ON "ultimate_adventures_overview_gallery" USING btree ("image_id");
  CREATE INDEX "ultimate_adventures_itineraries_accommodation_order_idx" ON "ultimate_adventures_itineraries_accommodation" USING btree ("order");
  CREATE INDEX "ultimate_adventures_itineraries_accommodation_parent_idx" ON "ultimate_adventures_itineraries_accommodation" USING btree ("parent_id");
  CREATE INDEX "ultimate_adventures_itineraries_meal_order_idx" ON "ultimate_adventures_itineraries_meal" USING btree ("order");
  CREATE INDEX "ultimate_adventures_itineraries_meal_parent_idx" ON "ultimate_adventures_itineraries_meal" USING btree ("parent_id");
  CREATE INDEX "ultimate_adventures_itineraries_order_idx" ON "ultimate_adventures_itineraries" USING btree ("_order");
  CREATE INDEX "ultimate_adventures_itineraries_parent_id_idx" ON "ultimate_adventures_itineraries" USING btree ("_parent_id");
  CREATE INDEX "ultimate_adventures_itineraries_media_idx" ON "ultimate_adventures_itineraries" USING btree ("media_id");
  CREATE INDEX "ultimate_adventures_itineraries_hotel_idx" ON "ultimate_adventures_itineraries" USING btree ("hotel_id");
  CREATE INDEX "ultimate_adventures_dates_order_idx" ON "ultimate_adventures_dates" USING btree ("_order");
  CREATE INDEX "ultimate_adventures_dates_parent_id_idx" ON "ultimate_adventures_dates" USING btree ("_parent_id");
  CREATE INDEX "ultimate_adventures_cost_order_idx" ON "ultimate_adventures_cost" USING btree ("_order");
  CREATE INDEX "ultimate_adventures_cost_parent_id_idx" ON "ultimate_adventures_cost" USING btree ("_parent_id");
  CREATE INDEX "ultimate_adventures_populated_authors_order_idx" ON "ultimate_adventures_populated_authors" USING btree ("_order");
  CREATE INDEX "ultimate_adventures_populated_authors_parent_id_idx" ON "ultimate_adventures_populated_authors" USING btree ("_parent_id");
  CREATE INDEX "ultimate_adventures_hero_image_idx" ON "ultimate_adventures" USING btree ("hero_image_id");
  CREATE INDEX "ultimate_adventures_home_image_idx" ON "ultimate_adventures" USING btree ("home_image_id");
  CREATE INDEX "ultimate_adventures_overview_image_idx" ON "ultimate_adventures" USING btree ("overview_image_id");
  CREATE INDEX "ultimate_adventures_overview_video_overview_video_video_idx" ON "ultimate_adventures" USING btree ("overview_video_video_id");
  CREATE INDEX "ultimate_adventures_meta_meta_image_idx" ON "ultimate_adventures" USING btree ("meta_image_id");
  CREATE INDEX "ultimate_adventures_slug_idx" ON "ultimate_adventures" USING btree ("slug");
  CREATE INDEX "ultimate_adventures_updated_at_idx" ON "ultimate_adventures" USING btree ("updated_at");
  CREATE INDEX "ultimate_adventures_created_at_idx" ON "ultimate_adventures" USING btree ("created_at");
  CREATE INDEX "ultimate_adventures__status_idx" ON "ultimate_adventures" USING btree ("_status");
  CREATE INDEX "ultimate_adventures_rels_order_idx" ON "ultimate_adventures_rels" USING btree ("order");
  CREATE INDEX "ultimate_adventures_rels_parent_idx" ON "ultimate_adventures_rels" USING btree ("parent_id");
  CREATE INDEX "ultimate_adventures_rels_path_idx" ON "ultimate_adventures_rels" USING btree ("path");
  CREATE INDEX "ultimate_adventures_rels_highlights_id_idx" ON "ultimate_adventures_rels" USING btree ("highlights_id");
  CREATE INDEX "ultimate_adventures_rels_users_id_idx" ON "ultimate_adventures_rels" USING btree ("users_id");
  CREATE INDEX "ultimate_adventures_rels_categories_id_idx" ON "ultimate_adventures_rels" USING btree ("categories_id");
  CREATE INDEX "ultimate_adventures_rels_locations_id_idx" ON "ultimate_adventures_rels" USING btree ("locations_id");
  CREATE INDEX "_ultimate_adventures_v_version_accommodation_order_idx" ON "_ultimate_adventures_v_version_accommodation" USING btree ("order");
  CREATE INDEX "_ultimate_adventures_v_version_accommodation_parent_idx" ON "_ultimate_adventures_v_version_accommodation" USING btree ("parent_id");
  CREATE INDEX "_ultimate_adventures_v_version_meal_order_idx" ON "_ultimate_adventures_v_version_meal" USING btree ("order");
  CREATE INDEX "_ultimate_adventures_v_version_meal_parent_idx" ON "_ultimate_adventures_v_version_meal" USING btree ("parent_id");
  CREATE INDEX "_ultimate_adventures_v_version_overview_gallery_order_idx" ON "_ultimate_adventures_v_version_overview_gallery" USING btree ("_order");
  CREATE INDEX "_ultimate_adventures_v_version_overview_gallery_parent_id_idx" ON "_ultimate_adventures_v_version_overview_gallery" USING btree ("_parent_id");
  CREATE INDEX "_ultimate_adventures_v_version_overview_gallery_image_idx" ON "_ultimate_adventures_v_version_overview_gallery" USING btree ("image_id");
  CREATE INDEX "_ultimate_adventures_v_version_itineraries_accommodation_order_idx" ON "_ultimate_adventures_v_version_itineraries_accommodation" USING btree ("order");
  CREATE INDEX "_ultimate_adventures_v_version_itineraries_accommodation_parent_idx" ON "_ultimate_adventures_v_version_itineraries_accommodation" USING btree ("parent_id");
  CREATE INDEX "_ultimate_adventures_v_version_itineraries_meal_order_idx" ON "_ultimate_adventures_v_version_itineraries_meal" USING btree ("order");
  CREATE INDEX "_ultimate_adventures_v_version_itineraries_meal_parent_idx" ON "_ultimate_adventures_v_version_itineraries_meal" USING btree ("parent_id");
  CREATE INDEX "_ultimate_adventures_v_version_itineraries_order_idx" ON "_ultimate_adventures_v_version_itineraries" USING btree ("_order");
  CREATE INDEX "_ultimate_adventures_v_version_itineraries_parent_id_idx" ON "_ultimate_adventures_v_version_itineraries" USING btree ("_parent_id");
  CREATE INDEX "_ultimate_adventures_v_version_itineraries_media_idx" ON "_ultimate_adventures_v_version_itineraries" USING btree ("media_id");
  CREATE INDEX "_ultimate_adventures_v_version_itineraries_hotel_idx" ON "_ultimate_adventures_v_version_itineraries" USING btree ("hotel_id");
  CREATE INDEX "_ultimate_adventures_v_version_dates_order_idx" ON "_ultimate_adventures_v_version_dates" USING btree ("_order");
  CREATE INDEX "_ultimate_adventures_v_version_dates_parent_id_idx" ON "_ultimate_adventures_v_version_dates" USING btree ("_parent_id");
  CREATE INDEX "_ultimate_adventures_v_version_cost_order_idx" ON "_ultimate_adventures_v_version_cost" USING btree ("_order");
  CREATE INDEX "_ultimate_adventures_v_version_cost_parent_id_idx" ON "_ultimate_adventures_v_version_cost" USING btree ("_parent_id");
  CREATE INDEX "_ultimate_adventures_v_version_populated_authors_order_idx" ON "_ultimate_adventures_v_version_populated_authors" USING btree ("_order");
  CREATE INDEX "_ultimate_adventures_v_version_populated_authors_parent_id_idx" ON "_ultimate_adventures_v_version_populated_authors" USING btree ("_parent_id");
  CREATE INDEX "_ultimate_adventures_v_parent_idx" ON "_ultimate_adventures_v" USING btree ("parent_id");
  CREATE INDEX "_ultimate_adventures_v_version_version_hero_image_idx" ON "_ultimate_adventures_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_ultimate_adventures_v_version_version_home_image_idx" ON "_ultimate_adventures_v" USING btree ("version_home_image_id");
  CREATE INDEX "_ultimate_adventures_v_version_version_overview_image_idx" ON "_ultimate_adventures_v" USING btree ("version_overview_image_id");
  CREATE INDEX "_ultimate_adventures_v_version_overview_video_version_ov_idx" ON "_ultimate_adventures_v" USING btree ("version_overview_video_video_id");
  CREATE INDEX "_ultimate_adventures_v_version_meta_version_meta_image_idx" ON "_ultimate_adventures_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_ultimate_adventures_v_version_version_slug_idx" ON "_ultimate_adventures_v" USING btree ("version_slug");
  CREATE INDEX "_ultimate_adventures_v_version_version_updated_at_idx" ON "_ultimate_adventures_v" USING btree ("version_updated_at");
  CREATE INDEX "_ultimate_adventures_v_version_version_created_at_idx" ON "_ultimate_adventures_v" USING btree ("version_created_at");
  CREATE INDEX "_ultimate_adventures_v_version_version__status_idx" ON "_ultimate_adventures_v" USING btree ("version__status");
  CREATE INDEX "_ultimate_adventures_v_created_at_idx" ON "_ultimate_adventures_v" USING btree ("created_at");
  CREATE INDEX "_ultimate_adventures_v_updated_at_idx" ON "_ultimate_adventures_v" USING btree ("updated_at");
  CREATE INDEX "_ultimate_adventures_v_latest_idx" ON "_ultimate_adventures_v" USING btree ("latest");
  CREATE INDEX "_ultimate_adventures_v_autosave_idx" ON "_ultimate_adventures_v" USING btree ("autosave");
  CREATE INDEX "_ultimate_adventures_v_rels_order_idx" ON "_ultimate_adventures_v_rels" USING btree ("order");
  CREATE INDEX "_ultimate_adventures_v_rels_parent_idx" ON "_ultimate_adventures_v_rels" USING btree ("parent_id");
  CREATE INDEX "_ultimate_adventures_v_rels_path_idx" ON "_ultimate_adventures_v_rels" USING btree ("path");
  CREATE INDEX "_ultimate_adventures_v_rels_highlights_id_idx" ON "_ultimate_adventures_v_rels" USING btree ("highlights_id");
  CREATE INDEX "_ultimate_adventures_v_rels_users_id_idx" ON "_ultimate_adventures_v_rels" USING btree ("users_id");
  CREATE INDEX "_ultimate_adventures_v_rels_categories_id_idx" ON "_ultimate_adventures_v_rels" USING btree ("categories_id");
  CREATE INDEX "_ultimate_adventures_v_rels_locations_id_idx" ON "_ultimate_adventures_v_rels" USING btree ("locations_id");
  CREATE INDEX "inclusion_exclusion_ultimate_adventure_inclusions_order_idx" ON "inclusion_exclusion_ultimate_adventure_inclusions" USING btree ("_order");
  CREATE INDEX "inclusion_exclusion_ultimate_adventure_inclusions_parent_id_idx" ON "inclusion_exclusion_ultimate_adventure_inclusions" USING btree ("_parent_id");
  CREATE INDEX "inclusion_exclusion_ultimate_adventure_exclusions_order_idx" ON "inclusion_exclusion_ultimate_adventure_exclusions" USING btree ("_order");
  CREATE INDEX "inclusion_exclusion_ultimate_adventure_exclusions_parent_id_idx" ON "inclusion_exclusion_ultimate_adventure_exclusions" USING btree ("_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_ultimate_adventures_fk" FOREIGN KEY ("ultimate_adventures_id") REFERENCES "public"."ultimate_adventures"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_ultimate_adventures_id_idx" ON "payload_locked_documents_rels" USING btree ("ultimate_adventures_id");`)
}
