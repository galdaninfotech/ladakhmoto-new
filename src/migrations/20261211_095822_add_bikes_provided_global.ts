import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "bikes_provided_bikes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE "bikes_provided" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "bikes_provided_bikes" ADD CONSTRAINT "bikes_provided_bikes_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "bikes_provided_bikes" ADD CONSTRAINT "bikes_provided_bikes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."bikes_provided"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "bikes_provided_bikes_order_idx" ON "bikes_provided_bikes" USING btree ("_order");
  CREATE INDEX "bikes_provided_bikes_parent_id_idx" ON "bikes_provided_bikes" USING btree ("_parent_id");
  CREATE INDEX "bikes_provided_bikes_image_idx" ON "bikes_provided_bikes" USING btree ("image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "bikes_provided_bikes" CASCADE;
  DROP TABLE "bikes_provided" CASCADE;`)
}
