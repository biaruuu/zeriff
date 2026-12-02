/** @type {import('next').NextConfig} */
const nextConfig = {
  compiler: { styledComponents: true },
  eslint: { ignoreDuringBuilds: true },
  reactStrictMode: true,
};
export default nextConfig;
