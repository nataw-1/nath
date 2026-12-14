import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  agentRules: false,
  experimental: { agentUpgrade: false, turbopackPluginRuntimeStrategy: "workerThreads" },
};

export default nextConfig;
