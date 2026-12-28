import expo from 'eslint-config-expo/flat.js';

export default [
  ...expo,
  {
    // Rule mới của React Compiler. Mã chuyển từ monorepo chưa theo các rule này nên chỉ cảnh báo; sửa hết thì bỏ khối này.
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      'react-hooks/purity': 'warn',
      'react-hooks/refs': 'warn',
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/use-memo': 'warn',
    },
  },
  {
    // vendor/contracts chép nguyên văn từ repo Classail/Classail, không sửa và không kiểm ở đây.
    ignores: ['dist/**', 'coverage/**', '.expo/**', 'vendor/**'],
  },
];
