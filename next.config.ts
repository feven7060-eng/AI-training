import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the dev server to send JS chunks when the site is opened
  // from another device on the local network, not only localhost.
  allowedDevOrigins: ["192.168.10.82"],
};

export default nextConfig;
