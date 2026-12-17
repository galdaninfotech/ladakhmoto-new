import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_bhutan_adventures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"title" varchar,
  	"limit" numeric DEFAULT 6,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_nepal_adventures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"title" varchar,
  	"limit" numeric DEFAULT 6,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rajasthan_adventures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"title" varchar,
  	"limit" numeric DEFAULT 6,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_bhutan_adventures" (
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
  
  CREATE TABLE "_pages_v_blocks_nepal_adventures" (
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
  
  CREATE TABLE "_pages_v_blocks_rajasthan_adventures" (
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
  
  ALTER TABLE "pages_blocks_bhutan_adventures" ADD CONSTRAINT "pages_blocks_bhutan_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_nepal_adventures" ADD CONSTRAINT "pages_blocks_nepal_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rajasthan_adventures" ADD CONSTRAINT "pages_blocks_rajasthan_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_bhutan_adventures" ADD CONSTRAINT "_pages_v_blocks_bhutan_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_nepal_adventures" ADD CONSTRAINT "_pages_v_blocks_nepal_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rajasthan_adventures" ADD CONSTRAINT "_pages_v_blocks_rajasthan_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_bhutan_adventures_order_idx" ON "pages_blocks_bhutan_adventures" USING btree ("_order");
  CREATE INDEX "pages_blocks_bhutan_adventures_parent_id_idx" ON "pages_blocks_bhutan_adventures" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_bhutan_adventures_path_idx" ON "pages_blocks_bhutan_adventures" USING btree ("_path");
  CREATE INDEX "pages_blocks_nepal_adventures_order_idx" ON "pages_blocks_nepal_adventures" USING btree ("_order");
  CREATE INDEX "pages_blocks_nepal_adventures_parent_id_idx" ON "pages_blocks_nepal_adventures" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_nepal_adventures_path_idx" ON "pages_blocks_nepal_adventures" USING btree ("_path");
  CREATE INDEX "pages_blocks_rajasthan_adventures_order_idx" ON "pages_blocks_rajasthan_adventures" USING btree ("_order");
  CREATE INDEX "pages_blocks_rajasthan_adventures_parent_id_idx" ON "pages_blocks_rajasthan_adventures" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rajasthan_adventures_path_idx" ON "pages_blocks_rajasthan_adventures" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_bhutan_adventures_order_idx" ON "_pages_v_blocks_bhutan_adventures" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_bhutan_adventures_parent_id_idx" ON "_pages_v_blocks_bhutan_adventures" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_bhutan_adventures_path_idx" ON "_pages_v_blocks_bhutan_adventures" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_nepal_adventures_order_idx" ON "_pages_v_blocks_nepal_adventures" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_nepal_adventures_parent_id_idx" ON "_pages_v_blocks_nepal_adventures" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_nepal_adventures_path_idx" ON "_pages_v_blocks_nepal_adventures" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_rajasthan_adventures_order_idx" ON "_pages_v_blocks_rajasthan_adventures" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rajasthan_adventures_parent_id_idx" ON "_pages_v_blocks_rajasthan_adventures" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rajasthan_adventures_path_idx" ON "_pages_v_blocks_rajasthan_adventures" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_bhutan_adventures" CASCADE;
  DROP TABLE "pages_blocks_nepal_adventures" CASCADE;
  DROP TABLE "pages_blocks_rajasthan_adventures" CASCADE;
  DROP TABLE "_pages_v_blocks_bhutan_adventures" CASCADE;
  DROP TABLE "_pages_v_blocks_nepal_adventures" CASCADE;
  DROP TABLE "_pages_v_blocks_rajasthan_adventures" CASCADE;`)
}
