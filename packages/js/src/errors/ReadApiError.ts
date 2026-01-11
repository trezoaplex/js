import { TrezoaplexError } from './TrezoaplexError';

/** @group Errors */
export class ReadApiError extends TrezoaplexError {
  readonly name: string = 'ReadApiError';
  constructor(message: string, cause?: Error) {
    super(message, 'rpc', undefined, cause);
  }
}
