const { getDefaultConfig } = require('expo/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

// Enable support for .cjs (CommonJS) files
defaultConfig.resolver.sourceExts.push('cjs');

// Optional: Disable unstable export support if it's causing problems
defaultConfig.resolver.unstable_enablePackageExports = false;

module.exports = defaultConfig;
