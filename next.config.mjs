/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // static export for GitHub Pages: `npm run build` writes out/
  output: 'export',
  images: { unoptimized: true },
  // served from https://chaudharyvivek1.github.io/portfolio/
  basePath: '/portfolio',
};

export default nextConfig;
