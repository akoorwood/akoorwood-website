/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{source:'/produk/kursi-boden',destination:'/produk/kursi-zoro',permanent:true}]
  },
  async headers() {
    return [{source:'/_responsive/:path*',headers:[{key:'Cache-Control',value:'public, max-age=31536000, immutable'}]}]
  }
}

module.exports = nextConfig
