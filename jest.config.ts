import type { Config } from 'jest';
import nextJest from 'next/jest.js';

const createJestConfig = nextJest({ dir: './' });
// Use forward slashes before Jest converts its regexes to native path separators.
const rootPattern = import.meta.dirname.replaceAll('\\', '/').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const customJestConfig: Config = {
  clearMocks: true,
  collectCoverage: true,
  collectCoverageFrom: ['src/**/*.{ts,tsx}', '!src/**/*.d.ts'],
  coverageDirectory: 'coverage',
  coverageProvider: 'v8',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(svg)$': '<rootDir>/__mocks__/svgMock.ts',
    '@marsidev/react-turnstile': '<rootDir>/__mocks__/turnstileMock.ts'
  },
  testEnvironment: 'jest-environment-jsdom',
  testPathIgnorePatterns: [
    `^${rootPattern}/__tests__/mocks/`,
    `^${rootPattern}/e2e/`,
    // This Node test registers a loader hook outside Jest's sandbox. test:ci runs it separately.
    `^${rootPattern}/scripts/tests/domain-link-routes[.]test[.]cjs$`
  ]
};

export default createJestConfig(customJestConfig);
