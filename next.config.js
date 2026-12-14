const { default: withPWA } = require('@schleegleixner/react-statamic-api/pwa/next')

/** @type {import('next').NextConfig} */
const nextConfig = {
  productionBrowserSourceMaps: true,
  async headers() {
    return [
      {
        source: '/icoset/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          { key: 'X-Frame-Options', value: 'ALLOWALL' },
          { key: 'Content-Security-Policy', value: 'frame-ancestors *;' },
        ],
      },
      {
        source: '/embed/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'ALLOWALL' },
          { key: 'Content-Security-Policy', value: 'frame-ancestors *;' },
        ],
      },
      {
        source: '/preview/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'ALLOWALL' },
          { key: 'Content-Security-Policy', value: 'frame-ancestors *;' },
        ],
      },
    ]
  },
  async rewrites() {
    return [
      // BrightSky sends no Access-Control-Allow-Origin, so proxy it through our
      // own origin instead of fetching it cross-origin from the browser.
      {
        source: '/api/weather',
        destination: 'https://api.brightsky.dev/weather',
      },
    ]
  },
  // Next asks for a Turbopack config next to a webpack one, even an empty one.
  turbopack: {},
  webpack: (config, _options) => {
    config.module.rules.push({
      test: /\.md$/,
      type: 'asset/source',
    })
    return config
  },
  output: 'standalone',
}

module.exports = withPWA(nextConfig)
