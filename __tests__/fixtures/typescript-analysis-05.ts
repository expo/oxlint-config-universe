import { describe, it, suite, test } from 'node:test';

async function save() {}

// The test runner waits for these promises
suite('suite', () => {
  test('test', async () => {});
  test.skip('test.skip', async () => {});
});
describe('describe', () => {
  it('it', async () => {
    save(); // no-floating-promises
  });
  it.only('it.only', async () => {});
  it.todo('it.todo');
  it.expectFailure('it.expectFailure', async () => {});
});
describe.skip('describe.skip', () => {});
