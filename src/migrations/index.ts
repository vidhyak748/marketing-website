import * as migration_20261215_104429_initial from './20261215_104429_initial';

export const migrations = [
  {
    up: migration_20261215_104429_initial.up,
    down: migration_20261215_104429_initial.down,
    name: '20261215_104429_initial'
  },
];
