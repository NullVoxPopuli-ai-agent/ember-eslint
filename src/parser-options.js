import { hasBabelConfig } from './utils.js';

export function esm(root) {
  let isBabelConfigPresent = hasBabelConfig(root);

  return {
    js: isBabelConfigPresent
      ? {
          ecmaFeatures: { modules: true },
          ecmaVersion: 'latest',
          babelOptions: {
            cwd: root,
          },
        }
      : {
          ecmaFeatures: { modules: true },
          ecmaVersion: 'latest',
          requireConfigFile: false,
          babelOptions: {
            parserOpts: { plugins: ['decorators', 'decoratorAutoAccessors'] },
          },
        },
    ts: {
      projectService: true,
      tsconfigRootDir: root,
      extraExtensions: ['.gjs', '.gts', '.json'],
    },
  };
}
