import * as migration_20261215_104429_initial from './20261215_104429_initial';
import * as migration_20261216_112747_site_settings_seo from './20261216_112747_site_settings_seo';
import * as migration_20261216_114729_site_settings_analytics from './20261216_114729_site_settings_analytics';
import * as migration_20261216_121301_banner_text_default from './20261216_121301_banner_text_default';

export const migrations = [
  {
    up: migration_20261215_104429_initial.up,
    down: migration_20261215_104429_initial.down,
    name: '20261215_104429_initial',
  },
  {
    up: migration_20261216_112747_site_settings_seo.up,
    down: migration_20261216_112747_site_settings_seo.down,
    name: '20261216_112747_site_settings_seo',
  },
  {
    up: migration_20261216_114729_site_settings_analytics.up,
    down: migration_20261216_114729_site_settings_analytics.down,
    name: '20261216_114729_site_settings_analytics',
  },
  {
    up: migration_20261216_121301_banner_text_default.up,
    down: migration_20261216_121301_banner_text_default.down,
    name: '20261216_121301_banner_text_default'
  },
];
