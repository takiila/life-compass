import { expect, it, vi } from 'vitest';
import { DEFAULT_STATE } from '../src/domain/defaults';
import { readState } from '../src/storage/readState';

it('initializes only absent storage and preserves unreadable or ambiguous records', async () => {
  const initialize = vi.fn(async () => DEFAULT_STATE);
  const serialized = JSON.stringify(DEFAULT_STATE);
  for (const records of [['{'], ['null'], ['{}'], ['{"schemaVersion":3}'], ['{"schemaVersion":4}'], [serialized, serialized], [undefined]]) {
    await expect(readState(records, initialize)).rejects.toThrow();
  }
  expect(await readState([serialized], initialize)).toEqual(DEFAULT_STATE);
  expect(initialize).not.toHaveBeenCalled();
  await readState([], initialize);
  expect(initialize).toHaveBeenCalledOnce();
});
