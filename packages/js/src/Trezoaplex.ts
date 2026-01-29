import { Connection } from '@trezoa/web3.js';
import { ReadApiConnection } from './utils/readApiConnection';
import { TrezoaplexPlugin, Cluster, resolveClusterFromConnection } from '@/types';
import { corePlugins } from '@/plugins/corePlugins';

export type TrezoaplexOptions = {
  cluster?: Cluster;
};

export class Trezoaplex {
  /** The connection object from Trezoa's SDK. */
  public readonly connection: Connection | ReadApiConnection;

  /** The cluster in which the connection endpoint belongs to. */
  public readonly cluster: Cluster;

  constructor(connection: Connection, options: TrezoaplexOptions = {}) {
    this.connection = connection;
    this.cluster = options.cluster ?? resolveClusterFromConnection(connection);
    this.use(corePlugins());
  }

  static make(connection: Connection, options: TrezoaplexOptions = {}) {
    return new this(connection, options);
  }

  use(plugin: TrezoaplexPlugin) {
    plugin.install(this);

    return this;
  }
}
