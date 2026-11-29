/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root: a package-lock.json in the home directory otherwise confuses Turbopack.
  turbopack: { root: __dirname },
};

module.exports = nextConfig;
