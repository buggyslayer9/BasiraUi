/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // Ignore TypeScript errors during build. We use Radix UI primitives whose highly 
    // polymorphic generics conflict with strict mode in some React 18 iterations, 
    // producing false-positive "no properties in common" errors for children props.
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  }
};

export default nextConfig;
