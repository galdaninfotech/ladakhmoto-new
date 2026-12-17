import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "_pages_v_blocks_ladakh_adventures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"title" varchar,
  	"limit" numeric DEFAULT 6,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  INSERT INTO "_pages_v_blocks_ladakh_adventures" ("_order", "_parent_id", "_path", "id", "enabled", "title", "limit", "_uuid", "block_name")
  SELECT "_order", "_parent_id", "_path", "id", "enabled", "title", "limit", "_uuid", "block_name" FROM "_pages_v_blocks_adventure_rides";
  SELECT setval(pg_get_serial_sequence('_pages_v_blocks_ladakh_adventures', 'id'), COALESCE((SELECT MAX("id") FROM "_pages_v_blocks_ladakh_adventures"), 1), true);

  ALTER TABLE "_pages_v_blocks_adventure_rides" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "_pages_v_blocks_adventure_rides" CASCADE;
  ALTER TABLE "pages_blocks_adventure_rides" RENAME TO "pages_blocks_ladakh_adventures";
  ALTER TABLE "pages_blocks_ladakh_adventures" DROP CONSTRAINT "pages_blocks_adventure_rides_parent_id_fk";
  
  DROP INDEX "pages_blocks_adventure_rides_order_idx";
  DROP INDEX "pages_blocks_adventure_rides_parent_id_idx";
  DROP INDEX "pages_blocks_adventure_rides_path_idx";
  ALTER TABLE "_pages_v_blocks_ladakh_adventures" ADD CONSTRAINT "_pages_v_blocks_ladakh_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "_pages_v_blocks_ladakh_adventures_order_idx" ON "_pages_v_blocks_ladakh_adventures" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_ladakh_adventures_parent_id_idx" ON "_pages_v_blocks_ladakh_adventures" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_ladakh_adventures_path_idx" ON "_pages_v_blocks_ladakh_adventures" USING btree ("_path");
  ALTER TABLE "pages_blocks_ladakh_adventures" ADD CONSTRAINT "pages_blocks_ladakh_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_ladakh_adventures_order_idx" ON "pages_blocks_ladakh_adventures" USING btree ("_order");
  CREATE INDEX "pages_blocks_ladakh_adventures_parent_id_idx" ON "pages_blocks_ladakh_adventures" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_ladakh_adventures_path_idx" ON "pages_blocks_ladakh_adventures" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_adventure_rides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"title" varchar,
  	"limit" numeric DEFAULT 6,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_adventure_rides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"title" varchar,
  	"limit" numeric DEFAULT 6,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  INSERT INTO "pages_blocks_adventure_rides" ("_order", "_parent_id", "_path", "id", "enabled", "title", "limit", "block_name")
  SELECT "_order", "_parent_id", "_path", "id", "enabled", "title", "limit", "block_name" FROM "pages_blocks_ladakh_adventures";

  INSERT INTO "_pages_v_blocks_adventure_rides" ("_order", "_parent_id", "_path", "id", "enabled", "title", "limit", "_uuid", "block_name")
  SELECT "_order", "_parent_id", "_path", "id", "enabled", "title", "limit", "_uuid", "block_name" FROM "_pages_v_blocks_ladakh_adventures";
  SELECT setval(pg_get_serial_sequence('_pages_v_blocks_adventure_rides', 'id'), COALESCE((SELECT MAX("id") FROM "_pages_v_blocks_adventure_rides"), 1), true);

  DROP TABLE "pages_blocks_ladakh_adventures" CASCADE;
  DROP TABLE "_pages_v_blocks_ladakh_adventures" CASCADE;
  ALTER TABLE "pages_blocks_adventure_rides" ADD CONSTRAINT "pages_blocks_adventure_rides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_adventure_rides" ADD CONSTRAINT "_pages_v_blocks_adventure_rides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_adventure_rides_order_idx" ON "pages_blocks_adventure_rides" USING btree ("_order");
  CREATE INDEX "pages_blocks_adventure_rides_parent_id_idx" ON "pages_blocks_adventure_rides" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_adventure_rides_path_idx" ON "pages_blocks_adventure_rides" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_adventure_rides_order_idx" ON "_pages_v_blocks_adventure_rides" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_adventure_rides_parent_id_idx" ON "_pages_v_blocks_adventure_rides" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_adventure_rides_path_idx" ON "_pages_v_blocks_adventure_rides" USING btree ("_path");`)
}
