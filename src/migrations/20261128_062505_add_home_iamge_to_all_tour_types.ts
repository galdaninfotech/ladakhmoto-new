import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "ultimate_adventures" ADD COLUMN "home_image_id" integer;
  ALTER TABLE "_ultimate_adventures_v" ADD COLUMN "version_home_image_id" integer;
  ALTER TABLE "biking_adventures" ADD COLUMN "home_image_id" integer;
  ALTER TABLE "_biking_adventures_v" ADD COLUMN "version_home_image_id" integer;
  ALTER TABLE "holiday_packages" ADD COLUMN "home_image_id" integer;
  ALTER TABLE "_holiday_packages_v" ADD COLUMN "version_home_image_id" integer;
  ALTER TABLE "ultimate_adventures" ADD CONSTRAINT "ultimate_adventures_home_image_id_media_id_fk" FOREIGN KEY ("home_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ultimate_adventures_v" ADD CONSTRAINT "_ultimate_adventures_v_version_home_image_id_media_id_fk" FOREIGN KEY ("version_home_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "biking_adventures" ADD CONSTRAINT "biking_adventures_home_image_id_media_id_fk" FOREIGN KEY ("home_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_biking_adventures_v" ADD CONSTRAINT "_biking_adventures_v_version_home_image_id_media_id_fk" FOREIGN KEY ("version_home_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "holiday_packages" ADD CONSTRAINT "holiday_packages_home_image_id_media_id_fk" FOREIGN KEY ("home_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_holiday_packages_v" ADD CONSTRAINT "_holiday_packages_v_version_home_image_id_media_id_fk" FOREIGN KEY ("version_home_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "ultimate_adventures_home_image_idx" ON "ultimate_adventures" USING btree ("home_image_id");
  CREATE INDEX "_ultimate_adventures_v_version_version_home_image_idx" ON "_ultimate_adventures_v" USING btree ("version_home_image_id");
  CREATE INDEX "biking_adventures_home_image_idx" ON "biking_adventures" USING btree ("home_image_id");
  CREATE INDEX "_biking_adventures_v_version_version_home_image_idx" ON "_biking_adventures_v" USING btree ("version_home_image_id");
  CREATE INDEX "holiday_packages_home_image_idx" ON "holiday_packages" USING btree ("home_image_id");
  CREATE INDEX "_holiday_packages_v_version_version_home_image_idx" ON "_holiday_packages_v" USING btree ("version_home_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "ultimate_adventures" DROP CONSTRAINT "ultimate_adventures_home_image_id_media_id_fk";
  
  ALTER TABLE "_ultimate_adventures_v" DROP CONSTRAINT "_ultimate_adventures_v_version_home_image_id_media_id_fk";
  
  ALTER TABLE "biking_adventures" DROP CONSTRAINT "biking_adventures_home_image_id_media_id_fk";
  
  ALTER TABLE "_biking_adventures_v" DROP CONSTRAINT "_biking_adventures_v_version_home_image_id_media_id_fk";
  
  ALTER TABLE "holiday_packages" DROP CONSTRAINT "holiday_packages_home_image_id_media_id_fk";
  
  ALTER TABLE "_holiday_packages_v" DROP CONSTRAINT "_holiday_packages_v_version_home_image_id_media_id_fk";
  
  DROP INDEX "ultimate_adventures_home_image_idx";
  DROP INDEX "_ultimate_adventures_v_version_version_home_image_idx";
  DROP INDEX "biking_adventures_home_image_idx";
  DROP INDEX "_biking_adventures_v_version_version_home_image_idx";
  DROP INDEX "holiday_packages_home_image_idx";
  DROP INDEX "_holiday_packages_v_version_version_home_image_idx";
  ALTER TABLE "ultimate_adventures" DROP COLUMN "home_image_id";
  ALTER TABLE "_ultimate_adventures_v" DROP COLUMN "version_home_image_id";
  ALTER TABLE "biking_adventures" DROP COLUMN "home_image_id";
  ALTER TABLE "_biking_adventures_v" DROP COLUMN "version_home_image_id";
  ALTER TABLE "holiday_packages" DROP COLUMN "home_image_id";
  ALTER TABLE "_holiday_packages_v" DROP COLUMN "version_home_image_id";`)
}
