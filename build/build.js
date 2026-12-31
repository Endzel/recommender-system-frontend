'use strict'

const { rimraf } = require('rimraf')
const path = require('path')
const webpack = require('webpack')
const config = require('../config')
const webpackConfig = require('./webpack.prod.conf')

;(async () => {
  await require('./check-versions')()

  const ora = (await import('ora')).default
  const chalk = (await import('chalk')).default

  const spinner = ora('building for production...')
  spinner.start()

  await rimraf(path.join(config.build.assetsRoot, config.build.assetsSubDirectory))

  webpack(webpackConfig, (err, stats) => {
    spinner.stop()
    if (err) throw err
    process.stdout.write(stats.toString({
      colors: true,
      modules: false,
      children: false,
      chunks: false,
      chunkModules: false
    }) + '\n\n')

    if (stats.hasErrors()) {
      console.log(chalk.red('  Build failed with errors.\n'))
      process.exit(1)
    }

    console.log(chalk.cyan('  Build complete.\n'))
    if (!process.env.API_URL) {
      console.log(chalk.yellow(
        '  Warning: API_URL is not set, so this build calls the local API at http://127.0.0.1:8000/api/.\n' +
        '  For a real deployment run: API_URL=https://example.com/api/ npm run build\n'
      ))
    }
    console.log(chalk.yellow(
      '  Tip: built files are meant to be served over an HTTP server.\n' +
      '  Opening index.html over file:// won\'t work.\n'
    ))
  })
})()
