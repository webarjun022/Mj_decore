const withOptimizedImages = require('next-optimized-images');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // Disable React Strict Mode to prevent double rendering in development
  experimental: {
    // This will help with hydration mismatches
    reactRoot: true,
    // Enable concurrent features
    concurrentFeatures: true,
    // Enable optimized images
    optimizeCss: true,
  },
  compiler: {
    // Enables the styled-components SWC transform
    styledComponents: true,
  },
  webpack: (config, { isServer, dev }) => {
    if (isServer) {
      // Handle server-side canvas if needed
      config.externals = [...config.externals, { canvas: 'canvas' }];
    }

    // Enable image optimization in development
    if (!dev) {
      config.module.rules.push({
        test: /\.(jpe?g|png|svg|gif|ico|webp)$/i,
        use: [
          {
            loader: 'file-loader',
            options: {
              publicPath: '/_next/static/images',
              outputPath: 'static/images',
              name: '[name]-[hash].[ext]',
            },
          },
          {
            loader: 'image-webpack-loader',
            options: {
              mozjpeg: {
                progressive: true,
                quality: 65,
              },
              optipng: {
                enabled: true,
              },
              pngquant: {
                quality: [0.65, 0.9],
                speed: 4,
              },
              gifsicle: {
                interlaced: false,
              },
              webp: {
                quality: 75,
              },
            },
          },
        ],
      });
    }
    return config;
  },
  images: {
    domains: ['images.unsplash.com', 'source.unsplash.com'],
    deviceSizes: [320, 480, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60,
  },
  optimizeImages: {
    handleImages: ['jpeg', 'png', 'svg', 'webp', 'gif'],
    optimizeImages: true,
    optimizeImagesInDev: false, // Disable in development for faster builds
    mozjpeg: {
      quality: 80,
    },
    pngquant: {
      quality: [0.7, 0.9],
    },
    webp: {
      quality: 75,
    },
  },
};

module.exports = withOptimizedImages(nextConfig);
