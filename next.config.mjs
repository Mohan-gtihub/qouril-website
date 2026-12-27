/** @type {import('next').NextConfig} */
const appHost = [{ type: "host", value: "app.quoril.in" }];

const nextConfig = {
  async headers() {
    return [{ source: "/:path*", has: appHost, headers: [
    {
        "key": "Content-Security-Policy",
        "value": "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https:; connect-src 'self' https://otrqtsltkefzzjjpqeha.supabase.co wss://otrqtsltkefzzjjpqeha.supabase.co; upgrade-insecure-requests"
    },
    {
        "key": "X-Content-Type-Options",
        "value": "nosniff"
    },
    {
        "key": "X-Frame-Options",
        "value": "DENY"
    },
    {
        "key": "Referrer-Policy",
        "value": "strict-origin-when-cross-origin"
    },
    {
        "key": "Permissions-Policy",
        "value": "camera=(), microphone=(), geolocation=()"
    }
] }];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: appHost, destination: "/workspace/index.html" },
        { source: "/assets/:path*", has: appHost, destination: "/workspace/assets/:path*" },
        { source: "/sounds/:path*", has: appHost, destination: "/workspace/sounds/:path*" },
        { source: "/icon.png", has: appHost, destination: "/workspace/icon.png" },
        { source: "/brand-mark.png", has: appHost, destination: "/workspace/brand-mark.png" },
      ],
    };
  },
  reactStrictMode: true,
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
