import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "locations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"slug" varchar,
  	"slug_lock" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "ultimate_adventures_rels" ADD COLUMN "locations_id" integer;
  ALTER TABLE "_ultimate_adventures_v_rels" ADD COLUMN "locations_id" integer;
  ALTER TABLE "biking_adventures_rels" ADD COLUMN "locations_id" integer;
  ALTER TABLE "_biking_adventures_v_rels" ADD COLUMN "locations_id" integer;
  ALTER TABLE "holiday_packages_rels" ADD COLUMN "locations_id" integer;
  ALTER TABLE "_holiday_packages_v_rels" ADD COLUMN "locations_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "locations_id" integer;
  CREATE INDEX "locations_slug_idx" ON "locations" USING btree ("slug");
  CREATE INDEX "locations_updated_at_idx" ON "locations" USING btree ("updated_at");
  CREATE INDEX "locations_created_at_idx" ON "locations" USING btree ("created_at");
  ALTER TABLE "ultimate_adventures_rels" ADD CONSTRAINT "ultimate_adventures_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v_rels" ADD CONSTRAINT "_ultimate_adventures_v_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "biking_adventures_rels" ADD CONSTRAINT "biking_adventures_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_biking_adventures_v_rels" ADD CONSTRAINT "_biking_adventures_v_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_packages_rels" ADD CONSTRAINT "holiday_packages_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_packages_v_rels" ADD CONSTRAINT "_holiday_packages_v_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "ultimate_adventures_rels_locations_id_idx" ON "ultimate_adventures_rels" USING btree ("locations_id");
  CREATE INDEX "_ultimate_adventures_v_rels_locations_id_idx" ON "_ultimate_adventures_v_rels" USING btree ("locations_id");
  CREATE INDEX "biking_adventures_rels_locations_id_idx" ON "biking_adventures_rels" USING btree ("locations_id");
  CREATE INDEX "_biking_adventures_v_rels_locations_id_idx" ON "_biking_adventures_v_rels" USING btree ("locations_id");
  CREATE INDEX "holiday_packages_rels_locations_id_idx" ON "holiday_packages_rels" USING btree ("locations_id");
  CREATE INDEX "_holiday_packages_v_rels_locations_id_idx" ON "_holiday_packages_v_rels" USING btree ("locations_id");
  CREATE INDEX "payload_locked_documents_rels_locations_id_idx" ON "payload_locked_documents_rels" USING btree ("locations_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "locations" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "locations" CASCADE;
  ALTER TABLE "ultimate_adventures_rels" DROP CONSTRAINT "ultimate_adventures_rels_locations_fk";
  
  ALTER TABLE "_ultimate_adventures_v_rels" DROP CONSTRAINT "_ultimate_adventures_v_rels_locations_fk";
  
  ALTER TABLE "biking_adventures_rels" DROP CONSTRAINT "biking_adventures_rels_locations_fk";
  
  ALTER TABLE "_biking_adventures_v_rels" DROP CONSTRAINT "_biking_adventures_v_rels_locations_fk";
  
  ALTER TABLE "holiday_packages_rels" DROP CONSTRAINT "holiday_packages_rels_locations_fk";
  
  ALTER TABLE "_holiday_packages_v_rels" DROP CONSTRAINT "_holiday_packages_v_rels_locations_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_locations_fk";
  
  DROP INDEX "ultimate_adventures_rels_locations_id_idx";
  DROP INDEX "_ultimate_adventures_v_rels_locations_id_idx";
  DROP INDEX "biking_adventures_rels_locations_id_idx";
  DROP INDEX "_biking_adventures_v_rels_locations_id_idx";
  DROP INDEX "holiday_packages_rels_locations_id_idx";
  DROP INDEX "_holiday_packages_v_rels_locations_id_idx";
  DROP INDEX "payload_locked_documents_rels_locations_id_idx";
  ALTER TABLE "ultimate_adventures_rels" DROP COLUMN "locations_id";
  ALTER TABLE "_ultimate_adventures_v_rels" DROP COLUMN "locations_id";
  ALTER TABLE "biking_adventures_rels" DROP COLUMN "locations_id";
  ALTER TABLE "_biking_adventures_v_rels" DROP COLUMN "locations_id";
  ALTER TABLE "holiday_packages_rels" DROP COLUMN "locations_id";
  ALTER TABLE "_holiday_packages_v_rels" DROP COLUMN "locations_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "locations_id";`)
}
