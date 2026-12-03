/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return ['escape-hawkins', 'clubspark'].map(slug => ({
      source: '/work/' + slug,
      destination: '/#work',
      permanent: false,
    }));
  },
};

module.exports = nextConfig;
