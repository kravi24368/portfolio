import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faAngellist } from '@fortawesome/free-brands-svg-icons/faAngellist';
import { faFacebookF } from '@fortawesome/free-brands-svg-icons/faFacebookF';
import { faGithub } from '@fortawesome/free-brands-svg-icons/faGithub';
import { faInstagram } from '@fortawesome/free-brands-svg-icons/faInstagram';
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons/faLinkedinIn';
import { faTwitter } from '@fortawesome/free-brands-svg-icons/faTwitter';
import { faEnvelope } from '@fortawesome/free-regular-svg-icons/faEnvelope';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons/faWhatsapp';
import { faTelegram } from '@fortawesome/free-brands-svg-icons/faTelegram';

export interface ContactItem {
  link: string;
  label: string;
  icon: IconDefinition;
}

const data: ContactItem[] = [
  {
    link: 'https://www.linkedin.com/in/ravi-kumar-b4824341b',
    label: 'LinkedIn',
    icon: faLinkedinIn,
  },
  {
    link: 'https://github.com/kravi24368',
    label: 'Github',
    icon: faGithub,
  },
  {
    link: 'https://x.com/kravi24368',
    label: 'X',
    icon: faTwitter,
  },
  {
    link: 'https://angel.co/ravi-kumar-1689',
    label: 'Angel List',
    icon: faAngellist,
  },
  {
    link: 'https://www.instagram.com/ravi.kumar010414/',
    label: 'Instagram',
    icon: faInstagram,
  },
  {
    link: 'https://facebook.com/61592286646125',
    label: 'Facebook',
    icon: faFacebookF,
  },
  {
    link: 'mailto:ravi.kumar010414@gmail.com',
    label: 'Email',
    icon: faEnvelope,
  },
  {
    link: 'https://wa.me/17747477387',
    label: 'WhatsApp',
    icon: faWhatsapp,
  },
  {
    link: 'https://t.me/theseus_athens',
    label: 'Telegram',
    icon: faTelegram,
  },
];

export default data;
