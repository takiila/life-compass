export function createPersistenceQueue<T>(save: (value: T) => Promise<void>, onError?: (error: unknown) => void) {
  let pending: Promise<void> = Promise.resolve();
  return {
    enqueue(value: T) {
      const write = pending.then(() => save(value));
      pending = write.catch((error) => { onError?.(error); });
      return write;
    },
    flush() { return pending; },
  };
}
