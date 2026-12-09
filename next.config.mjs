const pagesBuild = process.env.GITHUB_PAGES_BUILD === "true"

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  ...(pagesBuild ? { output: "export", trailingSlash: true } : { distDir: ".next-local" }),
  basePath: process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? "",

  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Performance optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  reactStrictMode: true,
  poweredByHeader: false,
}

export default nextConfig
