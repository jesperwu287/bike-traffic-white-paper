// @ts-check
/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Bike Traffic White Paper',
  tagline: 'Papers on issues of interest to Isla Vista residents',
  favicon: 'img/bike.svg',

  future: {},

  url: 'https://jesperwu287.github.io',
  baseUrl: '/bike-traffic-white-paper/',
  organizationName: 'jesperwu287',
  projectName: 'bike-traffic-white-paper',
  trailingSlash: false,
  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: 'docs',
          routeBasePath: 'paper',
          sidebarPath: './sidebars.js',
          editUrl: undefined,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/bike.svg',
      colorMode: {
        defaultMode: 'light',
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Bike Traffic White Paper',
        logo: {
          alt: 'Series mark',
          src: 'img/bike.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Table of Contents',
          },
          {
            href: 'https://github.com/jesperwu287/bike-traffic-white-paper',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 4,
      },
    }),
};

export default config;
