/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://chargecity.co",
  generateRobotsTxt: true,
  changefreq: "weekly",
  priority: 0.8,
  exclude: ["/api/*", "/icon.png"],
  // /contact reads ?product= so it is rendered on demand and isn't auto-detected.
  additionalPaths: async (config) => [await config.transform(config, "/contact")],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api",
      },
    ],
  },
};
