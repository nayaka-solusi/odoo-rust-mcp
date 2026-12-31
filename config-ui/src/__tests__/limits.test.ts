import { describe, expect, it } from 'vitest';
import { batchLimitProblem } from '../limits';

describe('batchLimitProblem', () => {
  it('accepts empty (the default) and whole numbers from 1 to 10000', () => {
    for (const ok of ['', '  ', '1', '500', ' 250 ', '10000']) expect(batchLimitProblem(ok)).toBeUndefined();
  });

  it('refuses what the server would refuse', () => {
    for (const bad of ['0', '10001', '-5', '1.5', 'many']) expect(batchLimitProblem(bad)).toMatch(/whole number from 1 to 10000/);
  });
});
