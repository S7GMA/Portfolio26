/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      // Root now boots straight into the desktop/IDE experience instead of
      // the old chooser screen. /velvet and /ide are kept as direct aliases
      // in case anything still links to them.
      { source: '/', destination: '/ide.html' },
      { source: '/velvet', destination: '/velvet.html' },
      { source: '/ide', destination: '/ide.html' },
    ]
  },
}

export default nextConfig
