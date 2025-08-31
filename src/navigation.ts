import { getPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'About',
      items: [
        {
          text: 'About Us',
          href: getPermalink('/about'),
        },
        {
          text: 'Founder',
          href: getPermalink('/founder'),
        },
        {
          text: 'Contact Us',
          href: getPermalink('/contact'),
        },
      ],
    },
    {
      text: 'Services',
      items: [
        {
          text: 'List of Services',
          href: getPermalink('/services'),
        },
        {
          text: 'Interactive Navigator.',
          href: getPermalink('/interactive'),
        },
        {
          text: 'Ask a nurse',
          href: getPermalink('/ask-a-nurse'),
        },
      ],
    },
    {
      text: 'Patient Journey',
      href: getPermalink('/stories'),
    },
    {
      text: 'Patient & Caregiver Hub',
      items: [
        {
          text: 'Knowledge in plain language',
          href: getPermalink('/information/patients-caregiver-hub'),
        },
        {
          text: 'Medical terms',
          href: getPermalink('/information/medical-terms'),
        },
        {
          text: 'Acronyms',
          href: getPermalink('/information/acronyms'),
        },
        {
          text: 'Mental Resources',
          href: getPermalink('/information/mental-resources'),
        }
      ],
    },
    {
      text: 'For Professional',
      href: getPermalink('/information/professional'),
    },
    {
      text: 'Maps',
      href: getPermalink('/maps'),
    },
    {
      text: 'Advocacy',
      items: [
        {
          text: 'Legislation Tracker',
          href: getPermalink('/advocacy/legislation-tracker'),
        },
        {
          text: 'Advocacy Resources',
          href: getPermalink('/advocacy/advocacy-resources'),
        },
        {
          text: 'Success Stories',
          href: getPermalink('/advocacy/success-stories'),
        },
      ],
    }
  ],
  actions: [{ text: 'Donate', href: getPermalink('/donate') }],
};

export const footerData = {
  links: [
    {
      title: 'Product',
      links: [
        { text: 'Features', href: '#' },
        { text: 'Security', href: '#' },
        { text: 'Team', href: '#' },
        { text: 'Enterprise', href: '#' },
        { text: 'Customer stories', href: '#' },
        { text: 'Pricing', href: '#' },
        { text: 'Resources', href: '#' },
      ],
    },
    {
      title: 'Platform',
      links: [
        { text: 'Developer API', href: '#' },
        { text: 'Partners', href: '#' },
        { text: 'Atom', href: '#' },
        { text: 'Electron', href: '#' },
        { text: 'AstroWind Desktop', href: '#' },
      ],
    },
    {
      title: 'Support',
      links: [
        { text: 'Docs', href: '#' },
        { text: 'Community Forum', href: '#' },
        { text: 'Professional Services', href: '#' },
        { text: 'Skills', href: '#' },
        { text: 'Status', href: '#' },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'About', href: '#' },
        { text: 'Blog', href: '#' },
        { text: 'Careers', href: '#' },
        { text: 'Press', href: '#' },
        { text: 'Inclusion', href: '#' },
        { text: 'Social Impact', href: '#' },
        { text: 'Shop', href: '#' },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'X', icon: 'tabler:brand-x', href: '#' },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: '#' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/UnmaskingC/' },
    { ariaLabel: 'Linkedin', icon: 'tabler:brand-linkedin', href: 'https://www.linkedin.com/company/unmasking-the-reality-of-lung-cancer/?originalSubdomain=ca' },
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
    { ariaLabel: 'Youtube', icon: 'tabler:brand-youtube', href: 'https://www.youtube.com/@unmaskingtherealityoflungcance' },
    { ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/Uwater1/unmask' },
  ],
  footNote: ``,
};
