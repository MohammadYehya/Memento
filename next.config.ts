import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
        {
            protocol: 'https',
            hostname: 'usorrfcbmcdvpnlnenah.supabase.co'
        }
    ]
}
};

export default nextConfig;
