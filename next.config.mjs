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
      { source: '/velvet', destination: '/velvet.html' },
      { source: '/ide', destination: '/ide.html' },
    ]
  },
}

export default nextConfig
