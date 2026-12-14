/** @type {import('next').NextConfig} */

const nextConfig = {
  // Allow isolated checks while the normal development server is running.
  distDir: process.env.SC_NEXT_DIST_DIR || ".next",
  trailingSlash: false,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/api/bossbirthday/27/rsvps",
        headers: [{ key: "Cache-Control", value: "private, no-store" }],
      },
      {
        source: "/bossbirthday/27/admin",
        headers: [{ key: "Referrer-Policy", value: "no-referrer" }],
      },
    ]
  },
  async redirects() {
    return [
      { source: "/paginas-web-para-empresas", destination: "/diseno-web-mallorca", permanent: true },
      { source: "/software-a-medida", destination: "/software-a-medida-mallorca", permanent: true },
    ]
  },
  images: {
    unoptimized: false,
    // Proposal images are served directly behind middleware, never through the
    // public optimizer cache. Keep the existing portfolio assets optimizable.
    localPatterns: [
      { pathname: '/logo/**' },
      { pathname: '/*.png' },
      { pathname: '/*.jpg' },
      { pathname: '/*.webp' },
      { pathname: '/*.svg' },
    ],
  },
  webpack: (config, { isServer }) => {
    // Optional local escape hatch for machines with very little free disk.
    if (process.env.SC_BUILD_MEMORY_CACHE === '1') config.cache = false;
    if (!isServer) {
      config.externals = [...(config.externals || []), { canvas: 'canvas' }];
    }
    return config;
  },
}

export default nextConfig;
