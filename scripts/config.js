/**
 * Personal profile & apps configuration.
 * Edit your name, taglines, apps, Buy Me a Coffee URL, sections, and links here.
 */
window.config = {
  name: 'Amal',
  handle: '@Vinter-calls',
  avatarUrl: 'https://avatars.githubusercontent.com/u/32697768?v=4',
  taglines: [
    'Software & Mobile App Developer',
    'Building practical apps & tools',
  ],

  // Display mode for the Apps section: 'detailed' or 'compact'
  defaultAppView: 'detailed',

  apps: [
    {
      id: 'any-print',
      name: 'Any Print',
      version: 'v1.0.0',
      platform: 'Android & iOS / iPadOS',
      summary:
        'A mobile printing studio built with React Native (Expo) to arrange and resize multiple images on a single page and print directly over Wi-Fi / IP (IPP).',
      appPageUrl: './any-print/',
      downloadUrl: '/downloads/Any_Print.apk',
      downloadLabel: 'Download APK (17 MB)',
      highlights: [
        'Multi-image page canvas (A4, Letter, 4x6, 5x7, Legal) with snap guides & pinch resize',
        'Exact physical sizing in mm / cm / in + ID Card (85.6 x 54 mm) & Passport (35 x 45 mm) presets',
        '1-tap templates (1-Up to 9-Up, ID Front + Back, Passport 8-up Grid)',
        'Direct Wi-Fi / IP (IPP) printer discovery, auto IP reconnect, PDF/PWG Raster/JPEG & Share Sheet import',
      ],
    },
    {
      id: 'lp-gurukulam',
      name: 'LP Gurukulam',
      version: '',
      platform: '',
      summary: 'Official page for the LP Gurukulam app.',
      appPageUrl: './lp-gurukulam/',
      downloadUrl: '',
      downloadLabel: 'Download App',
      highlights: [],
    },
    // Add more apps here to showcase multiple apps on your profile:
    // {
    //   id: 'my-second-app',
    //   name: 'Second App',
    //   version: 'v1.0.0',
    //   platform: 'Web / Android',
    //   summary: 'Short description of your second app.',
    //   appPageUrl: './second-app/',
    //   downloadUrl: '',
    //   highlights: ['Feature one', 'Feature two'],
    // },
  ],

  // Buy Me a Coffee button shown directly below the Apps display section
  buyMeACoffee: {
    label: 'Buy me a coffee',
    note: 'Enjoying Any Print or my projects?',
    url: 'https://buymeacoffee.com/amlv',
  },

  // Optional profile sections (add Work, Education, or Projects when ready)
  sections: [
    // {
    //   title: 'Work',
    //   items: [
    //     {
    //       label: 'Role Title',
    //       desc: 'Company / Focus (Year - Present)',
    //     },
    //   ],
    // },
    // {
    //   title: 'Education',
    //   items: [
    //     {
    //       label: 'Degree or Certification',
    //       desc: 'Institution (Year - Year)',
    //     },
    //   ],
    // },
  ],

  links: [
    {
      label: 'github',
      url: 'https://github.com/Vinter-calls',
    },
    {
      label: 'any print',
      url: './any-print/',
    },
    {
      label: 'lp gurukulam',
      url: './lp-gurukulam/',
    },
  ],
};
