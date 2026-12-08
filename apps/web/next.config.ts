import type { NextConfig } from "next";

const staticDemo = process.env.NEXTASP_STATIC_DEMO === "1";

const nextConfig: NextConfig = {
  reactCompiler: true,
  ...(staticDemo
    ? { output: "export", images: { unoptimized: true } }
    : {
        async rewrites() {
          return [
            {
              source: "/api/:path*",
              destination: `${process.env.NEXT_PUBLIC_API_URL}/:path*`,
            },
          ];
        },
      }),
};

export default nextConfig;
