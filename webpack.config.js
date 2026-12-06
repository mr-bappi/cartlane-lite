const path               = require('path');
const fs                 = require('fs');
const MinimizerPlugin       = require('minimizer-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');


function normalizeCssText(contents) {
  const normalizedNewlines = String(contents ?? '')
    .replaceAll('\r\n', '\n')
    .replaceAll('\r', '\n');
  const lines = normalizedNewlines.split('\n');

  for (let index = 0; index < lines.length; index += 1) {
    let end = lines[index].length;

    while (end > 0) {
      const character = lines[index][end - 1];
      if (character !== ' ' && character !== '\t') {
        break;
      }
      end -= 1;
    }

    lines[index] = lines[index].slice(0, end);
  }

  while (lines.length > 0 && lines[lines.length - 1] === '') {
    lines.pop();
  }

  return `${lines.join('\n')}\n`;
}

class CleanAdminCssPlugin {
  apply(compiler) {
    compiler.hooks.beforeRun.tap('CleanAdminCssPlugin', () => {
      const cssDir = path.resolve(__dirname, 'assets/css');
      if (!fs.existsSync(cssDir)) {
        return;
      }

      for (const fileName of fs.readdirSync(cssDir)) {
        const isAdminCss = fileName === 'admin-app.css'
          || fileName === 'admin-app.css.map'
          || fileName.endsWith('.admin-app.css')
          || fileName.endsWith('.admin-app.css.map');

        if (isAdminCss) {
          fs.rmSync(path.join(cssDir, fileName), { force: true });
        }
      }
    });
  }
}


class SourceCorrespondencePlugin {
  apply(compiler) {
    compiler.hooks.afterEmit.tap('SourceCorrespondencePlugin', (compilation) => {
      const manifest = { schema: 1, assets: {} };
      const buildInputs = [
        'package.json',
        'package-lock.json',
        'webpack.config.js',
        'postcss.config.js',
        'tailwind.config.js',
      ];

      const collectResource = (candidate, sourceFiles, packages) => {
        if (typeof candidate !== 'string' || candidate === '') return;

        const resource = candidate.split('?')[0];
        const normalized = resource.split(path.sep).join('/');
        const marker = '/node_modules/';
        const markerIndex = normalized.lastIndexOf(marker);

        if (markerIndex >= 0) {
          const packagePath = normalized.slice(markerIndex + marker.length).split('/');
          const packageName = packagePath[0]?.startsWith('@')
            ? packagePath.slice(0, 2).join('/')
            : packagePath[0];
          if (packageName) packages.add(packageName);
          return;
        }

        if (!path.isAbsolute(resource) || !fs.existsSync(resource)) return;

        const relative = path.relative(__dirname, resource).split(path.sep).join('/');
        if (relative && !relative.startsWith('../')) {
          sourceFiles.add(relative);
        }
      };

      const collectModule = (module, sourceFiles, packages, seen = new Set()) => {
        if (!module || seen.has(module)) return;
        seen.add(module);

        collectResource(module.resource, sourceFiles, packages);

        // MiniCssExtractPlugin can expose extracted CSS modules without a
        // `resource` property. Their identifier still contains the original
        // absolute CSS path, separated from loader metadata by `!` or `|`.
        // Parse those segments so shared/unnamed CSS chunks retain a readable
        // source correspondence record.
        if (typeof module.identifier === 'function') {
          for (const segment of module.identifier().split(/[!|]/)) {
            collectResource(segment.trim(), sourceFiles, packages);
          }
        }

        const nestedModules = module.modules || module._modules;
        if (nestedModules && Symbol.iterator in Object(nestedModules)) {
          for (const nested of nestedModules) {
            collectModule(nested, sourceFiles, packages, seen);
          }
        }

        if (module.rootModule) {
          collectModule(module.rootModule, sourceFiles, packages, seen);
        }
      };

      const normalizeAssetPath = (fileName) => {
        const normalized = fileName.split(path.sep).join('/');
        if (normalized.startsWith('../css/')) {
          return `assets/css/${normalized.slice('../css/'.length)}`;
        }
        return `assets/js/${normalized}`;
      };

      for (const chunk of compilation.chunks) {
        const sourceFiles = new Set();
        const packages = new Set();

        for (const module of compilation.chunkGraph.getChunkModulesIterable(chunk)) {
          collectModule(module, sourceFiles, packages);
        }

        for (const fileName of chunk.files) {
          const assetPath = normalizeAssetPath(fileName);
          if (!/\.(?:js|css)$/.test(assetPath)) continue;

          manifest.assets[assetPath] = {
            sourceFiles: [...sourceFiles].sort(),
            packages: [...packages].sort(),
            buildInputs,
          };
        }
      }

      const staticCssAssets = {
        'assets/css/frontend.css': {
          sourceFiles: [
            'src/css/frontend/index.css',
            'src/css/frontend/base.css',
            'src/css/frontend/side-cart.css',
            'src/css/frontend/checkout.css',
            'src/css/frontend/order-bump.css',
            'src/css/frontend/recommendations.css',
            'src/css/frontend/upsell.css',
          ],
          buildInputs: [
            'package.json',
            'scripts/build-frontend-css.mjs',
          ],
        },
        'assets/css/email-recovery.css': {
          sourceFiles: ['assets/css/email-recovery.css'],
          buildInputs: [],
        },
      };

      for (const [staticCssAsset, mapping] of Object.entries(staticCssAssets)) {
        if (!fs.existsSync(path.resolve(__dirname, staticCssAsset))) {
          continue;
        }

        manifest.assets[staticCssAsset] = {
          sourceFiles: mapping.sourceFiles,
          packages: [],
          buildInputs: mapping.buildInputs,
        };
      }

      const outputDir = path.resolve(__dirname, 'build');
      fs.mkdirSync(outputDir, { recursive: true });
      fs.writeFileSync(
        path.join(outputDir, 'source-correspondence.json'),
        `${JSON.stringify(manifest, null, 2)}\n`,
        'utf8'
      );
    });
  }
}

class NormalizeCssAssetsPlugin {
  apply(compiler) {
    compiler.hooks.thisCompilation.tap('NormalizeCssAssetsPlugin', (compilation) => {
      compilation.hooks.processAssets.tap(
        {
          name: 'NormalizeCssAssetsPlugin',
          stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE,
        },
        (assets) => {
          for (const fileName of Object.keys(assets)) {
            if (!fileName.endsWith('.css')) continue;

            const current = compilation.getAsset(fileName)?.source.source().toString() || '';
            const normalized = normalizeCssText(current);

            if (normalized !== current) {
              compilation.updateAsset(
                fileName,
                new compiler.webpack.sources.RawSource(normalized)
              );
            }
          }
        }
      );
    });

    compiler.hooks.afterEmit.tap('NormalizeCssAssetsPlugin', (compilation) => {
      if (path.resolve(compilation.compiler.outputPath) !== path.resolve(__dirname, 'assets/js')) {
        return;
      }

      const cssDir = path.resolve(__dirname, 'assets/css');
      if (!fs.existsSync(cssDir)) return;

      for (const fileName of fs.readdirSync(cssDir)) {
        if (!fileName.endsWith('.css')) continue;

        const filePath = path.join(cssDir, fileName);
        const current = fs.readFileSync(filePath, 'utf8');
        const normalized = normalizeCssText(current);

        if (normalized !== current) {
          fs.writeFileSync(filePath, normalized);
        }
      }
    });
  }
}

module.exports = (env = {}, argv) => {
  const isProd = argv.mode === 'production';
  const isReviewerUnminified = env.cartlaneUnminified === true || env.cartlaneUnminified === '1';
  const outputPath = isReviewerUnminified
    ? path.resolve(__dirname, 'build/unminified-assets/js')
    : path.resolve(__dirname, 'assets/js');

  return {
    entry: {
      'admin-app': './src/js/app/main.jsx',
      'deactivation-feedback': './src/js/admin/deactivation-feedback.js',
      'side-cart': './src/js/frontend/side-cart.js',
      checkout: './src/js/frontend/checkout.js',
      'checkout-blocks': './src/js/frontend/checkout-blocks.jsx',
    },
    output: {
      path:       outputPath,
      filename:   '[name].js',
      chunkFilename: isProd && !isReviewerUnminified ? '[name].[contenthash:8].js' : '[name].js',
      clean:      true,
    },
    resolve: {
      extensions: ['.jsx', '.js'],
    },
    module: {
      rules: [
        {
          test:    /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: [
                ['@babel/preset-env', { targets: '> 0.5%, last 2 versions, not dead' }],
                ['@babel/preset-react', { runtime: 'automatic' }],
              ],
            },
          },
        },
        {
          test: /\.css$/,
          use: [
            MiniCssExtractPlugin.loader,
            {
              loader: 'css-loader',
              options: {
                url: false,
              },
            },
            'postcss-loader',
          ],
        },
      ],
    },
    plugins: [
      ...(!isReviewerUnminified ? [new CleanAdminCssPlugin(), new SourceCorrespondencePlugin()] : []),
      new NormalizeCssAssetsPlugin(),
      new MiniCssExtractPlugin({
        filename: '../css/[name].css',
        chunkFilename: isProd && !isReviewerUnminified ? '../css/[name].[contenthash:8].admin-app.css' : '../css/[name].admin-app.css',
      }),
    ],
    externals: {
      react:        'React',
      'react-dom':  'ReactDOM',
    },
    optimization: {
      minimize: isProd,
      minimizer: isProd && !isReviewerUnminified
        ? [
            new MinimizerPlugin({
              minify: MinimizerPlugin.terserMinify,
              minimizerOptions: {
                compress: {
                  drop_console: true,
                },
              },
              extractComments: true,
            }),
          ]
        : [],
      moduleIds: 'deterministic',
      chunkIds: 'deterministic',
      splitChunks: {
        chunks: 'async',
        cacheGroups: {
          recharts: {
            test: /[\\/]node_modules[\\/]recharts[\\/]/,
            name: 'vendor-recharts',
            priority: 30,
            enforce: true,
          },
          icons: {
            test: /[\\/]node_modules[\\/]lucide-react[\\/]/,
            name: 'vendor-icons',
            priority: 25,
            enforce: true,
          },
          appShell: {
            test: /[\\/]node_modules[\\/](@tanstack[\\/]react-query|react-router|react-router-dom)[\\/]/,
            name: 'vendor-admin-shell',
            priority: 20,
            enforce: true,
          },
          uiPrimitives: {
            test: /[\\/]node_modules[\\/](@radix-ui|class-variance-authority|clsx|tailwind-merge)[\\/]/,
            name: 'vendor-ui-primitives',
            priority: 15,
            enforce: true,
          },
        },
      },
    },
    devtool: false,
    performance: {
      hints: isProd ? 'warning' : false,
      maxEntrypointSize: 350 * 1024,
      maxAssetSize: 260 * 1024,
    },
  };
};
