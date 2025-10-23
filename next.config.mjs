/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: `
              default-src 'self';
              script-src 'self';
              style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://fonts.googleapis.com;
              connect-src 'self' https://checkout.uat.telluride.shopyourway.com https://payment.uat.telluride.shopyourway.com https://cdn.jsdelivr.net;
              img-src 'self' data: https:;
              font-src 'self' data: https://fonts.gstatic.com;
              frame-ancestors 'self' https://checkoutweb.uat.telluride.shopyourway.com https://pywweb.uat.telluride.shopyourway.com http://localhost:3000;
              object-src 'none';
              base-uri 'self';
              form-action 'self' https://payment.uat.telluride.shopyourway.com;
              upgrade-insecure-requests;
              block-all-mixed-content;
              report-uri /api/javascripterror;
            `.replace(/\n/g, ' ')
          }
        ]
      }
    ];
  }
};

export default nextConfig;
