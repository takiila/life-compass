import { parseStateSnapshot } from '../domain/backup';
import type { AppState } from '../domain/types';

// Only a missing record may initialize storage. Do not replace unreadable data.
export async function readState(
  records: readonly unknown[],
  initialize: () => Promise<AppState>,
): Promise<AppState> {
  if (!records.length) return initialize();
  if (records.length !== 1 || typeof records[0] !== 'string') throw new Error('Invalid state record');
  return parseStateSnapshot(records[0]);
}
