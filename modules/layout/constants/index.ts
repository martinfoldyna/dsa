import config from 'config';

export const navigationItems = [
    {
        title: 'Co děláme',
        href: `#${config.sections.ourWork}`,
    },
    {
        title: 'Služby',
        href: `#${config.sections.services}`,
    },
    {
        title: 'Kdo jsme',
        href: `#${config.sections.aboutUs}`,
    },
    {
        title: 'Kontakt',
        href: `#${config.sections.contact}`,
    },
];
