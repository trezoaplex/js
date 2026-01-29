import type { Trezoaplex } from '../../Trezoaplex';

// Low-level modules.
import { identityModule } from '../identityModule';
import { storageModule } from '../storageModule';
import { rpcModule } from '../rpcModule';
import { operationModule } from '../operationModule';
import { programModule } from '../programModule';
import { utilsModule } from '../utilsModule';

// Default drivers.
import { guestIdentity } from '../guestIdentity';
import { irysStorage } from '../irysStorage';

// Verticals.
import { systemModule } from '../systemModule';
import { tokenModule } from '../tokenModule';
import { nftModule } from '../nftModule';
import { candyMachineV2Module } from '../candyMachineV2Module';
import { candyMachineModule } from '../candyMachineModule';
import { auctionHouseModule } from '../auctionHouseModule';

export const corePlugins = () => ({
  install(trezoaplex: Trezoaplex) {
    // Low-level modules.
    trezoaplex.use(identityModule());
    trezoaplex.use(storageModule());
    trezoaplex.use(rpcModule());
    trezoaplex.use(operationModule());
    trezoaplex.use(programModule());
    trezoaplex.use(utilsModule());

    // Default drivers.
    trezoaplex.use(guestIdentity());
    trezoaplex.use(irysStorage());

    // Verticals.
    trezoaplex.use(systemModule());
    trezoaplex.use(tokenModule());
    trezoaplex.use(nftModule());
    trezoaplex.use(candyMachineV2Module());
    trezoaplex.use(candyMachineModule());
    trezoaplex.use(auctionHouseModule());
  },
});
