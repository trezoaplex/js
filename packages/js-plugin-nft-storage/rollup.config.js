import { createConfigs } from '../../rollup.config';
import pkg from './package.json';

export default createConfigs({
  pkg,
  dependenciesToExcludeInBundle: [
    '@trezoaplex-foundation/js',
    '@ipld/dag-pb',
    '@nftstorage/trezoaplex-auth',
    'ipfs-car',
    'ipfs-unixfs',
    'multiformats',
    'nft.storage',
  ],
  builds: [
    {
      dir: 'dist/esm',
      format: 'es',
      bundle: true,
    },
    {
      dir: 'dist/cjs',
      format: 'cjs',
      bundle: true,
    },
  ],
});
