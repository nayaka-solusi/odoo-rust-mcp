/** server.json's key for the records one odoo_create_batch call may create (Nayaka fork). */
export const BATCH_KEY = 'createBatchMaxRecords';
/** The server's limit when server.json sets none. */
export const BATCH_DEFAULT = 100;
/** The most the server accepts. */
export const BATCH_MAX = 10000;

/** Why the batch limit typed cannot be saved; undefined when it can. Empty is the default. */
export function batchLimitProblem(text: string): string | undefined {
  if (text.trim() === '') return undefined;
  const n = Number(text.trim());
  if (!Number.isInteger(n) || n < 1 || n > BATCH_MAX)
    return `Enter a whole number from 1 to ${BATCH_MAX}, or leave it empty for ${BATCH_DEFAULT}.`;
  return undefined;
}
