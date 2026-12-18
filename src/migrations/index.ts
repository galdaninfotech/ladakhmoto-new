import * as migration_20260520_142831_merged_initial_migration from './20260520_142831_merged_initial_migration';
import * as migration_20260614_094647_highlights_collection from './20260614_094647_highlights_collection';
import * as migration_20260614_100247_update_tours_with_highlights from './20260614_100247_update_tours_with_highlights';
import * as migration_20260616_030850_add_overview_map_column from './20260616_030850_add_overview_map_column';
import * as migration_20260619_020623_alter_hero_fields from './20260619_020623_alter_hero_fields';
import * as migration_20260619_074104_add_highlights_field_to_footer from './20260619_074104_add_highlights_field_to_footer';
import * as migration_20260627_043232_add_offerurl_field_hero_slides from './20260627_043232_add_offerurl_field_hero_slides';
import * as migration_20260708_123354_add_categories_to_tours from './20260708_123354_add_categories_to_tours';
import * as migration_20260710_031433_add_bio_to_users from './20260710_031433_add_bio_to_users';
import * as migration_20260710_034334_add_hotels_block_to_pages from './20260710_034334_add_hotels_block_to_pages';
import * as migration_20260710_044605_add_highlights_block_to_pages from './20260710_044605_add_highlights_block_to_pages';
import * as migration_20260714_010351_add_deal_of_the_day_block from './20260714_010351_add_deal_of_the_day_block';
import * as migration_20260811_045609_hotels_gallery from './20260811_045609_hotels_gallery';
import * as migration_20261128_062505_add_home_iamge_to_all_tour_types from './20261128_062505_add_home_iamge_to_all_tour_types';
import * as migration_20261128_064634_add_location_collection_and_field from './20261128_064634_add_location_collection_and_field';
import * as migration_20261128_095559_remove_ultimate_adventures from './20261128_095559_remove_ultimate_adventures';
import * as migration_20261211_095822_add_bikes_provided_global from './20261211_095822_add_bikes_provided_global';
import * as migration_20261215_063324_add_cta_urls_to_hero_slides from './20261215_063324_add_cta_urls_to_hero_slides';
import * as migration_20261217_101605_rename_adventure_rides_block_to_ladakh_adventures from './20261217_101605_rename_adventure_rides_block_to_ladakh_adventures';
import * as migration_20261217_110346_add_bhutan_nepal_rajasthan_adventures_blocks from './20261217_110346_add_bhutan_nepal_rajasthan_adventures_blocks';
import * as migration_20261218_040947_cleanup_regional_adventure_block_fields from './20261218_040947_cleanup_regional_adventure_block_fields';

export const migrations = [
  {
    up: migration_20260520_142831_merged_initial_migration.up,
    down: migration_20260520_142831_merged_initial_migration.down,
    name: '20260520_142831_merged_initial_migration',
  },
  {
    up: migration_20260614_094647_highlights_collection.up,
    down: migration_20260614_094647_highlights_collection.down,
    name: '20260614_094647_highlights_collection',
  },
  {
    up: migration_20260614_100247_update_tours_with_highlights.up,
    down: migration_20260614_100247_update_tours_with_highlights.down,
    name: '20260614_100247_update_tours_with_highlights',
  },
  {
    up: migration_20260616_030850_add_overview_map_column.up,
    down: migration_20260616_030850_add_overview_map_column.down,
    name: '20260616_030850_add_overview_map_column',
  },
  {
    up: migration_20260619_020623_alter_hero_fields.up,
    down: migration_20260619_020623_alter_hero_fields.down,
    name: '20260619_020623_alter_hero_fields',
  },
  {
    up: migration_20260619_074104_add_highlights_field_to_footer.up,
    down: migration_20260619_074104_add_highlights_field_to_footer.down,
    name: '20260619_074104_add_highlights_field_to_footer',
  },
  {
    up: migration_20260627_043232_add_offerurl_field_hero_slides.up,
    down: migration_20260627_043232_add_offerurl_field_hero_slides.down,
    name: '20260627_043232_add_offerurl_field_hero_slides',
  },
  {
    up: migration_20260708_123354_add_categories_to_tours.up,
    down: migration_20260708_123354_add_categories_to_tours.down,
    name: '20260708_123354_add_categories_to_tours',
  },
  {
    up: migration_20260710_031433_add_bio_to_users.up,
    down: migration_20260710_031433_add_bio_to_users.down,
    name: '20260710_031433_add_bio_to_users',
  },
  {
    up: migration_20260710_034334_add_hotels_block_to_pages.up,
    down: migration_20260710_034334_add_hotels_block_to_pages.down,
    name: '20260710_034334_add_hotels_block_to_pages',
  },
  {
    up: migration_20260710_044605_add_highlights_block_to_pages.up,
    down: migration_20260710_044605_add_highlights_block_to_pages.down,
    name: '20260710_044605_add_highlights_block_to_pages',
  },
  {
    up: migration_20260714_010351_add_deal_of_the_day_block.up,
    down: migration_20260714_010351_add_deal_of_the_day_block.down,
    name: '20260714_010351_add_deal_of_the_day_block',
  },
  {
    up: migration_20260811_045609_hotels_gallery.up,
    down: migration_20260811_045609_hotels_gallery.down,
    name: '20260811_045609_hotels_gallery',
  },
  {
    up: migration_20261128_062505_add_home_iamge_to_all_tour_types.up,
    down: migration_20261128_062505_add_home_iamge_to_all_tour_types.down,
    name: '20261128_062505_add_home_iamge_to_all_tour_types',
  },
  {
    up: migration_20261128_064634_add_location_collection_and_field.up,
    down: migration_20261128_064634_add_location_collection_and_field.down,
    name: '20261128_064634_add_location_collection_and_field',
  },
  {
    up: migration_20261128_095559_remove_ultimate_adventures.up,
    down: migration_20261128_095559_remove_ultimate_adventures.down,
    name: '20261128_095559_remove_ultimate_adventures',
  },
  {
    up: migration_20261211_095822_add_bikes_provided_global.up,
    down: migration_20261211_095822_add_bikes_provided_global.down,
    name: '20261211_095822_add_bikes_provided_global',
  },
  {
    up: migration_20261215_063324_add_cta_urls_to_hero_slides.up,
    down: migration_20261215_063324_add_cta_urls_to_hero_slides.down,
    name: '20261215_063324_add_cta_urls_to_hero_slides',
  },
  {
    up: migration_20261217_101605_rename_adventure_rides_block_to_ladakh_adventures.up,
    down: migration_20261217_101605_rename_adventure_rides_block_to_ladakh_adventures.down,
    name: '20261217_101605_rename_adventure_rides_block_to_ladakh_adventures',
  },
  {
    up: migration_20261217_110346_add_bhutan_nepal_rajasthan_adventures_blocks.up,
    down: migration_20261217_110346_add_bhutan_nepal_rajasthan_adventures_blocks.down,
    name: '20261217_110346_add_bhutan_nepal_rajasthan_adventures_blocks',
  },
  {
    up: migration_20261218_040947_cleanup_regional_adventure_block_fields.up,
    down: migration_20261218_040947_cleanup_regional_adventure_block_fields.down,
    name: '20261218_040947_cleanup_regional_adventure_block_fields'
  },
];
