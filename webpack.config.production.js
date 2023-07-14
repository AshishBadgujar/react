const path = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    mode: 'production',
    entry: {
        main: path.join(__dirname, 'src/index.jsx'),
    },
    output: {
        path: path.resolve(__dirname, 'build'),
        filename: '[name].js',
        publicPath: '/',
    },
    module: {
        rules: [
            {
                test: /\.(jsx|js|mjs)?$/,
                exclude: /node_modules/,
                use: ['babel-loader'],
            },
            {
                test: /\.css$/,
                use: [
                    'style-loader',
                    {
                        loader: 'css-loader',
                        options: { sourceMap: true },
                    },
                ],
            },
            {
                test: /\.(jpe?g|png|gif|woff2?|eot|ttf|otf|svg)$/,
                use: [
                    {
                        loader: 'url-loader',
                        options: { limit: 10000 },
                    },
                ],
            },
            {
                test: /\.(woff2?|eot|ttf|otf)$/,
                use: [
                    {
                        loader: 'file-loader',
                        options: { name: '[name].[ext]' },
                    },
                ],
            },
        ],
    },
    resolve: {
        modules: [path.join(__dirname, 'src'), 'node_modules'],
        extensions: ['.*', '.mjs', '.js', '.jsx', ".css"],
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: path.join(__dirname, 'src/index.html'),
            favicon: path.join(__dirname, 'src/favicon.png'),
        }),
        new webpack.DefinePlugin({
            'process.env': {
                NODE_ENV: JSON.stringify('production'),
                API_URL: JSON.stringify('https://jira-api.ivorreic.com'),
            },
        }),
        new webpack.IgnorePlugin(/^\.\/locale$/, /moment$/),
    ],
};