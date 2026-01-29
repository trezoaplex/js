import type { S3Client } from '@aws-sdk/client-s3';
import type { Trezoaplex, TrezoaplexPlugin } from '@trezoaplex-foundation/js';
import { AwsStorageDriver } from './AwsStorageDriver';

export const awsStorage = (
  client: S3Client,
  bucketName: string
): TrezoaplexPlugin => ({
  install(trezoaplex: Trezoaplex) {
    trezoaplex.storage().setDriver(new AwsStorageDriver(client, bucketName));
  },
});
