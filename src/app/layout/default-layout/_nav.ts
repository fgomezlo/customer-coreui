import { INavData } from '@coreui/angular';

export const navItems: INavData[] = [
  {
    name: 'TU CARGA EN ALMACEN',
    url: '/dashboard',
    icon: 'fa-solid fa-gauge-high'
  },
  {
    title: true,
    name: 'Servicios'
  },
  {
    name: 'PRE-ALERTA',
    url: '/theme/colors',
    icon: 'fa-solid fa-inbox'
  },
  {
    name: 'CONSOLIDA / REEMPACA TU CARGA',
    url: '/theme/typography',
    linkProps: { fragment: 'headings' },
    icon: 'fa-solid fa-box-open'
  },
  {
    name: 'RASTREA TU CARGA',
    href: 'https://s3.stephytrackingonline.com/allpacks/MainWebsite.asp',
    attributes: { target: '_blank', rel: 'noopener noreferrer' },
    icon: 'fa-solid fa-magnifying-glass'
  },
  {
    name: 'ESTATUS DE TU REEMPAQUE',
    url: '/theme/typography',
    linkProps: { fragment: 'headings' },
    icon: 'fa-solid fa-list-check'
  }
];
