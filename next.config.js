/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ["whatsapp-web.js", "@prisma/client", "puppeteer"],
};

module.exports = nextConfig;
