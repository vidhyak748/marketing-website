import * as migration_20261215_104429_initial from './20261215_104429_initial';
import * as migration_20261216_112747_site_settings_seo from './20261216_112747_site_settings_seo';

export const migrations = [
  {
    up: migration_20261215_104429_initial.up,
    down: migration_20261215_104429_initial.down,
    name: '20261215_104429_initial',
  },
  {
    up: migration_20261216_112747_site_settings_seo.up,
    down: migration_20261216_112747_site_settings_seo.down,
    name: '20261216_112747_site_settings_seo'
  },
];
