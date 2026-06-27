import type { NextConfig } from "next"

const repoFromEnv = process.env.GITHUB_REPOSITORY?.split("/")[1]
const repo = repoFromEnv || "warehouse-store"
const isGithubPages = process.env.GITHUB_PAGES === "true"

const nextConfig: NextConfig = {
  output: isGithubPages ? "export" : undefined,
  basePath: isGithubPages ? `/${repo}` : undefined,
  assetPrefix: isGithubPages ? `/${repo}/` : undefined,
  trailingSlash: isGithubPages,
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: process.cwd(),
  },
}

export default nextConfig
