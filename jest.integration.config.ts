/**
 * @jest-config-loader esbuild-register
 */
import type { Config } from 'jest';

// ensure tests run in utc, like they will on cicd and on server; https://stackoverflow.com/a/56277249/15593329
process.env.TZ = 'UTC';

// ensure tests run like on local machines, so snapshots are equal on local && cicd
process.env.FORCE_COLOR = 'true';

// this checkout's root as a regex, escaped: jest pastes `<rootDir>` into a pattern raw, so a `(` or
// `+` in the path would break an anchor and let `.agent/` and `.temp/` suites run again
const rootDirPattern = __dirname.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// https://jestjs.io/docs/configuration
const config: Config = {
  verbose: true,
  reporters: [
    ['default', { summaryThreshold: 0 }], // ensure we always get a failure summary at the bottom, to avoid the hunt
    ['test-fns/slowtest.reporter.jest', { slow: '10s', output: '.log/slowtest/integration.report.json' }],
  ],
  testEnvironment: 'node',
  moduleFileExtensions: ['js', 'ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
  transform: {
    '^.+\\.(t|j)sx?$': '@swc/jest',
  },
  transformIgnorePatterns: [
    // here's an example of how to ignore esm module transformation, when needed
    // 'node_modules/(?!(@octokit|universal-user-agent|before-after-hook)/)',
  ],
  testMatch: [
    '**/*.integration.test.ts',
    '**/*._.intg.test.ts', // the `._.` kind seam; both suffix forms match
    '!**/.agent/.actors/**', // rhachet host-local state; holds a scratch clone of this repo, whose suites are not ours
    '!**/.agent/.cache/**',
    '!**/.yalc/**',
  ],
  // skip `.agent/` but for `.agent/repo=.this/`: rhachet roles, host-local clones, and the rmsafe trash
  // live there; a test there would run as ours, and a snapshot there would read as obsolete (the haste
  // map scans it). `.agent/repo=.this/` holds this repo's own skills and suites, so those run.
  // skip `.temp/` too: scratch clones live there
  testPathIgnorePatterns: ['/node_modules/', `${rootDirPattern}/\\.agent/(?!repo=\\.this(/|$))`, `${rootDirPattern}/\\.temp/`],
  modulePathIgnorePatterns: [`${rootDirPattern}/\\.agent/(?!repo=\\.this(/|$))`, `${rootDirPattern}/\\.temp/`],
  setupFilesAfterEnv: ['./jest.integration.env.ts'],

  // reclaim every temp dir genTempDir made this run (test-fns autoprune). jest needs BOTH keys;
  // one without the other stamps and never reclaims. the globalSetup COMPOSES the livedb wake
  // (resume the shared aurora-serverless cluster before the first query) with autoprune's setup,
  // and forwards globalConfig to it — a bare 'test-fns/autoprune.setup.jest' would leave the db
  // un-woken.
  globalSetup: './jest.integration.prepare.ts',
  globalTeardown: 'test-fns/autoprune.teardown.jest',

  // use 50% of threads to leave headroom for other processes
  maxWorkers: '50%', // https://stackoverflow.com/questions/71287710/why-does-jest-run-faster-with-maxworkers-50
};

// eslint-disable-next-line import/no-default-export
export default config;
