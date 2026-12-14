const { globSync } = require('node:fs')
const path = require('node:path')
const { copy } = require('esbuild-plugin-copy')
const { sassPlugin } = require('esbuild-sass-plugin')
const manifestPlugin = require('esbuild-plugin-manifest')
const { NodePackageImporter } = require('sass')
const { buildNotificationPlugin, cleanPlugin } = require('./utils')

/**
 * Copy additional assets into distribution
 */
const getAdditionalAssetsConfig = buildConfig => ({
  outdir: buildConfig.assets.outDir,
  plugins: [
    copy({
      resolveFrom: 'cwd',
      assets: buildConfig.assets.copy,
    }),
    buildNotificationPlugin('Assets (Additional)', buildConfig.isWatchMode),
  ],
})

/**
 * Build scss and javascript assets
 */
const getAssetsConfig = buildConfig => ({
  entryPoints: buildConfig.assets.entryPoints,
  outdir: buildConfig.assets.outDir,
  entryNames: '[ext]/[name].[hash]',
  minify: buildConfig.isProduction,
  sourcemap: !buildConfig.isProduction,
  platform: 'browser',
  target: 'es2018',
  external: ['/assets/*'],
  bundle: true,
  plugins: [
    cleanPlugin(globSync(buildConfig.assets.clear)),
    manifestPlugin({
      filename: 'asset-manifest.json',
      generate: entries =>
        Object.fromEntries(Object.entries(entries).map(paths => paths.map(p => p.replace(/^dist\//, '/')))),
    }),
    sassPlugin({
      quietDeps: true,
      importers: [new NodePackageImporter(process.cwd())],
      loadPaths: [process.cwd(), path.join(process.cwd(), 'node_modules')],
    }),
    buildNotificationPlugin('Assets', buildConfig.isWatchMode),
  ],
})

module.exports = { getAssetsConfig, getAdditionalAssetsConfig }
