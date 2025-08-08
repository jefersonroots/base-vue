// webpack.config.cjs
const path = require('path');
const { VueLoaderPlugin } = require('vue-loader');

module.exports = {
  mode: "development",
  output: {
    filename: "bundle.js",
    path: path.resolve(process.cwd(), "dist"),
    clean: true,
  },
  // Adicione regras de módulo
  module: {
    rules: [
      {
        test: /\.vue$/,
        loader: 'vue-loader'
      },
      {
        test: /\.js$/,
        loader: 'babel-loader'
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader', 'postcss-loader']
      }
    ]
  },
  resolve: {
    extensions: ['.js', '.ts', '.vue', '.json'],
    alias: {
      '@': path.resolve(__dirname, 'app')
    }
  },
  plugins: [
    new VueLoaderPlugin(),
  ],
};