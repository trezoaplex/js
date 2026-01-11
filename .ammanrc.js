const { LOCALHOST, tmpLedgerDir } = require('@trezoaplex-foundation/amman');
const tplTokenMetadata = require('@trezoaplex-foundation/tpl-token-metadata');
const tplCandyMachine = require('@trezoaplex-foundation/tpl-candy-machine');
const tplAuctionHouse = require('@trezoaplex-foundation/tpl-auction-house');
const tplCandyMachineCore = require('@trezoaplex-foundation/tpl-candy-machine-core');
const tplCandyGuard = require('@trezoaplex-foundation/tpl-candy-guard');
const path = require('path');
const MOCK_STORAGE_ID = 'js-next-sdk';

function localDeployPath(programName) {
  return path.join(__dirname, 'programs', `${programName}.so`);
}

const programs = [
  {
    label: 'Token Metadata',
    programId: tplTokenMetadata.PROGRAM_ADDRESS,
    deployPath: localDeployPath('tpl_token_metadata'),
  },
  {
    label: 'Candy Machine V2',
    programId: tplCandyMachine.PROGRAM_ADDRESS,
    deployPath: localDeployPath('tpl_candy_machine'),
  },
  {
    label: 'Auction House',
    programId: tplAuctionHouse.PROGRAM_ADDRESS,
    deployPath: localDeployPath('tpl_auction_house'),
  },
  {
    label: 'Candy Machine V3',
    programId: tplCandyMachineCore.PROGRAM_ADDRESS,
    deployPath: localDeployPath('tpl_candy_machine_core'),
  },
  {
    label: 'Candy Guard',
    programId: tplCandyGuard.PROGRAM_ADDRESS,
    deployPath: localDeployPath('tpl_candy_guard'),
  },
  {
    label: 'Gateway',
    programId: 'gatem74V238djXdzWnJf94Wo1DcnuGkfijbf3AuBhfs',
    deployPath: localDeployPath('trezoa_gateway_program'),
  },
  {
    label: 'Token Auth Rules',
    programId: 'auth9SigNpDKz4sJJ1DfCTuZrZNSAgh9sFD3rboVmgg',
    deployPath: localDeployPath('tpl_token_auth_rules'),
  },
];

module.exports = {
  validator: {
    killRunningValidators: true,
    programs,
    jsonRpcUrl: LOCALHOST,
    websocketUrl: '',
    commitment: 'confirmed',
    ledgerDir: tmpLedgerDir(),
    resetLedger: true,
    verifyFees: false,
  },
  relay: {
    accountProviders: {
      ...tplTokenMetadata.accountProviders,
      ...tplCandyMachine.accountProviders,
      // ...tplAuctionHouse.accountProviders,
      ...tplCandyMachineCore.accountProviders,
      ...tplCandyGuard.accountProviders,
    },
  },
  storage: {
    storageId: MOCK_STORAGE_ID,
    clearOnStart: true,
  },
  snapshot: {
    snapshotFolder: path.join(__dirname, 'snapshots'),
  },
};
