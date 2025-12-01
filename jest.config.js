const path = require('path');

module.exports = {
  preset: 'react-native',
  modulePathIgnorePatterns: [
    '<rootDir>/example/node_modules',
    '<rootDir>/example76',
    '<rootDir>/lib/',
  ],
  moduleNameMapper: {
    '^@10play/tentap-editor$': path.resolve(__dirname, './src/index.tsx'),
  },
};
