module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['<rootDir>/src/test-setup.ts'],
  moduleNameMapper: {
    '^@classail/contracts$': '<rootDir>/vendor/contracts/src/index.ts',
  },
};
