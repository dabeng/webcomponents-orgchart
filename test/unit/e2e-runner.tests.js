const assert = require('node:assert/strict');
const run = require('../../scripts/e2e.cjs');

describe('E2E build gate', function () {
  function runner(result) {
    return () => run({}, { run: async () => result });
  }

  it('rejects failed browser tests', async function () {
    await assert.rejects(runner({ status: 'finished', totalFailed: 1 }), /E2E tests failed: 1/);
  });

  it('rejects Cypress startup failures', async function () {
    await assert.rejects(runner({ status: 'failed', message: 'Browser did not start' }), /Browser did not start/);
  });

  it('accepts a fully passing run', async function () {
    await runner({ status: 'finished', totalFailed: 0 })();
  });
});