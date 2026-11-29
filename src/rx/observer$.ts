import { noop } from '../utils/fn.js';
import type { SubscribeArgs } from './types/observable.js';
import type { Observer } from './types/observer.js';

/**
 * Utility to simplify observer creation
 *
 * @since 1.0.0
 * @see Observer
 */
export function observer$<D>(...args: SubscribeArgs<D>): Observer<D> {
  if (typeof args[0] === 'function' || !args[0]) {
    return {
      start: noop,
      next: args[0] ?? noop,
      error: args[1] ?? noop,
      complete: args[2] ?? noop,
    };
  }

  return {
    start: args[0].start?.bind(args[0]) ?? noop,
    next: args[0].next?.bind(args[0]) ?? noop,
    error: args[0].error?.bind(args[0]) ?? noop,
    complete: args[0].complete?.bind(args[0]) ?? noop,
  };
}
