// Loads src/styles/*.js through Vite, which resolves the extensionless
// imports ('./color', './config') that plain Node ESM cannot.
import { runnerImport } from 'vite';

const opts = { configFile: false, logLevel: 'error' };

export const loadStyleModule = async (name) =>
  (await runnerImport(`./src/styles/${name}.js`, opts)).module;
