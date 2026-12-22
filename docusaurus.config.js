/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Thragg',
  tagline: 'Документация архитектуры и решений',
  url: 'http://localhost',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'throw',
  i18n: {
    defaultLocale: 'ru',
    locales: ['ru'],
  },
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],
  themeConfig: {
    navbar: {
      title: 'Thragg',
      items: [{ type: 'docSidebar', sidebarId: 'docs', label: 'Документация', position: 'left' }],
    },
    footer: {
      style: 'dark',
      copyright: `Thragg · ${new Date().getFullYear()}`,
    },
  },
};

module.exports = config;
