const run = async (options = {}, cypress = require('cypress')) => {
  const result = await cypress.run({ browser: process.env.CYPRESS_BROWSER || 'chrome', ...options });
  if (result.status === 'failed' || result.totalFailed) {
    throw new Error(result.message || 'E2E tests failed: ' + result.totalFailed);
  }
};

module.exports = run;
if (require.main === module) {
  run(process.argv[2] ? { spec: process.argv[2] } : {}).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}