const path = require('path');
const nodeExternals = require('webpack-node-externals');

const baseConfig = {
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader'
        }
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/,
        use: [
          {
            loader: 'file-loader',
            options: {
              name: '[name].[ext]',
              outputPath: 'images/'
            }
          }
        ]
      }
    ]
  },
  resolve: {
    extensions: ['.js', '.jsx']
  }
};

// Konfiguracja dla klienta (browser)
const clientConfig = {
  ...baseConfig,
  name: 'client',
  entry: './src/client.js',
  mode: 'development',
  target: 'web',
  output: {
    path: path.resolve(__dirname, 'dist/public'),
    filename: 'bundle.js',
    publicPath: '/static/'
  }
};

// Konfiguracja dla serwera (Node.js)
const serverConfig = {
  ...baseConfig,
  name: 'server',
  entry: './src/server.js',
  mode: 'development',
  target: 'node',
  externals: [nodeExternals()],
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'server.js'
  },
  module: {
    ...baseConfig.module,
    rules: [
      ...baseConfig.module.rules,
      {
        test: /\.css$/,
        use: 'null-loader' // Ignoruj CSS na serwerze
      }
    ]
  }
};

module.exports = [clientConfig, serverConfig];