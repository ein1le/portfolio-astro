export interface Contact {
  title: string;
  subtitle: string;
  link: string;
  img: string;
  icon?: string;
}

export const contacts: Contact[] = [
  {
    title: 'GitHub',
    subtitle: 'ein1le',
    link: 'https://www.github.com/ein1le',
    img: '',
    icon: 'github',
  },
  {
    title: 'LinkedIn',
    subtitle: 'wishawin',
    link: 'https://www.linkedin.com/in/wishawin',
    img: '',
    icon: 'linkedin',
  },
  {
    title: 'Telegram',
    subtitle: 'einle1',
    link: 'https://t.me/einle1',
    img: '',
    icon: 'telegram',
  },
  {
    title: 'Email',
    subtitle: 'wlertnawapan',
    link: 'https://mail.google.com/mail/?extsrc=mailto&url=mailto%3Awishawin%40gmail.com',
    img: '',
    icon: 'mail',
  },
  {
    title: 'Phone',
    subtitle: '+44 7534 578468',
    link: '',
    img: '',
    icon: 'phone',
  },
  {
    title: 'Kaggle',
    subtitle: 'wishawin',
    link: 'https://kaggle.com/wishawinlertnawapan',
    img: '',
    icon: 'kaggle',
  },
  {
    title: 'LeetCode',
    subtitle: 'ein_le',
    link: 'https://leetcode.com/u/ein_le/',
    img: '',
    icon: 'coding-language',
  },
  {
    // Amazon.com Inc., Apache License 2.0, via Wikimedia Commons
    title: 'Amazon Builder',
    subtitle: 'ein1le',
    link: 'https://builder.aws.com/community/@ein1le',
    img: awsLogo,
  },
  {
    title: 'Luma',
    subtitle: 'ein1le',
    link: 'https://luma.com/user/usr-L1XKsKA57pGwHoC',
    img: '',
    icon: 'star',
  },
];
import awsLogo from '../icons/aws.png?url';

