/**
 * Next.js configuration for Pip’s Christmas Lights.
 *
 * We enable the `appDir` experimental flag to opt in to the
 * App Router. Remote image domains are unrestricted so that the
 * user can link in their own hosted photos if desired.
 *
 * Note: This file is written using ECMAScript modules syntax
 * (export default) and uses the `.mjs` extension so that
 * Next.js can detect it. Using `next.config.ts` is not
 * supported for production builds.
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
}

export default nextConfig