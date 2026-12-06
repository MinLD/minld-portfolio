/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  agentRules: false,
  experimental: { agentUpgrade: false, globalNotFound: true },
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
