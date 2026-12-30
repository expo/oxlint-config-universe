const path = require('path');
const { globSync } = require('glob');

const lintAsync = require('./tools/lintAsync');

const configFile = path.resolve(__dirname, '../default.js');

it(`has a valid default config`, async () => {
  const results = await lintAsync(configFile, ['fixtures/all-00.js']);
  expect(results).toBeDefined();
}, 20000);

it(`allows TypeScript value and type declaration merging`, async () => {
  const results = await lintAsync(configFile, ['fixtures/typescript-declaration-merging.ts']);
  expect(results).toEqual([]);
}, 20000);

it(`allows void only as a statement`, async () => {
  const results = await lintAsync(configFile, ['fixtures/void-operator.js']);
  const voidMessages = results
    .flatMap(({ messages }) => messages)
    .filter(({ code }) => code === 'eslint(no-void)');
  expect(voidMessages.map(({ labels }) => labels[0].span.line)).toEqual([3]);
}, 20000);

it(`lints with the default config`, async () => {
  const files = globSync(path.resolve(__dirname, 'fixtures/*all*'));
  const results = await lintAsync(configFile, files);
  for (const result of results) {
    const relativeFilePath = path.relative(__dirname, result.filePath);
    delete result.filePath;
    expect(result).toMatchSnapshot(relativeFilePath);
  }
}, 20000);
