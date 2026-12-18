import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_ladakh_adventures" ADD COLUMN "description" varchar;
  ALTER TABLE "pages_blocks_bhutan_adventures" ADD COLUMN "description" varchar;
  ALTER TABLE "pages_blocks_nepal_adventures" ADD COLUMN "description" varchar;
  ALTER TABLE "pages_blocks_rajasthan_adventures" ADD COLUMN "description" varchar;
  ALTER TABLE "_pages_v_blocks_ladakh_adventures" ADD COLUMN "description" varchar;
  ALTER TABLE "_pages_v_blocks_bhutan_adventures" ADD COLUMN "description" varchar;
  ALTER TABLE "_pages_v_blocks_nepal_adventures" ADD COLUMN "description" varchar;
  ALTER TABLE "_pages_v_blocks_rajasthan_adventures" ADD COLUMN "description" varchar;
  ALTER TABLE "pages_blocks_ladakh_adventures" DROP COLUMN "limit";
  ALTER TABLE "pages_blocks_bhutan_adventures" DROP COLUMN "limit";
  ALTER TABLE "pages_blocks_nepal_adventures" DROP COLUMN "limit";
  ALTER TABLE "pages_blocks_rajasthan_adventures" DROP COLUMN "limit";
  ALTER TABLE "_pages_v_blocks_ladakh_adventures" DROP COLUMN "limit";
  ALTER TABLE "_pages_v_blocks_bhutan_adventures" DROP COLUMN "limit";
  ALTER TABLE "_pages_v_blocks_nepal_adventures" DROP COLUMN "limit";
  ALTER TABLE "_pages_v_blocks_rajasthan_adventures" DROP COLUMN "limit";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_ladakh_adventures" ADD COLUMN "limit" numeric DEFAULT 6;
  ALTER TABLE "pages_blocks_bhutan_adventures" ADD COLUMN "limit" numeric DEFAULT 6;
  ALTER TABLE "pages_blocks_nepal_adventures" ADD COLUMN "limit" numeric DEFAULT 6;
  ALTER TABLE "pages_blocks_rajasthan_adventures" ADD COLUMN "limit" numeric DEFAULT 6;
  ALTER TABLE "_pages_v_blocks_ladakh_adventures" ADD COLUMN "limit" numeric DEFAULT 6;
  ALTER TABLE "_pages_v_blocks_bhutan_adventures" ADD COLUMN "limit" numeric DEFAULT 6;
  ALTER TABLE "_pages_v_blocks_nepal_adventures" ADD COLUMN "limit" numeric DEFAULT 6;
  ALTER TABLE "_pages_v_blocks_rajasthan_adventures" ADD COLUMN "limit" numeric DEFAULT 6;
  ALTER TABLE "pages_blocks_ladakh_adventures" DROP COLUMN "description";
  ALTER TABLE "pages_blocks_bhutan_adventures" DROP COLUMN "description";
  ALTER TABLE "pages_blocks_nepal_adventures" DROP COLUMN "description";
  ALTER TABLE "pages_blocks_rajasthan_adventures" DROP COLUMN "description";
  ALTER TABLE "_pages_v_blocks_ladakh_adventures" DROP COLUMN "description";
  ALTER TABLE "_pages_v_blocks_bhutan_adventures" DROP COLUMN "description";
  ALTER TABLE "_pages_v_blocks_nepal_adventures" DROP COLUMN "description";
  ALTER TABLE "_pages_v_blocks_rajasthan_adventures" DROP COLUMN "description";`)
}
