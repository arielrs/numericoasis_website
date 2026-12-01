import type { Dictionary } from './en';

export const es = {
  site: {
    description:
      'Numeric Oasis crea apps del Atlassian Marketplace para Jira y Confluence Cloud: control de presupuesto, mapa de dependencias, registro de auditoría de configuración, diseño de páginas y confirmación de lectura. También crea software a medida, ofrece consultoría Atlassian y tiene un estudio de juegos.',
    location: 'Canoas, RS, Brasil',
    slogan: 'Software pequeño y terminado, en tres frentes.',
  },
  nav: {
    apps: 'Apps',
    guides: 'Guías',
    docs: 'Docs',
    customDev: 'Desarrollo a medida',
    consulting: 'Consultoría Atlassian',
    studio: 'Estudio de Juegos',
    about: 'Nosotros',
    browseApps: 'Ver las apps',
    toggleMenu: 'Abrir menú',
    mainNavLabel: 'Principal',
    homeAriaLabel: (siteName: string) => `Página de inicio de ${siteName}`,
  },
  footer: {
    headings: {
      fronts: 'Qué hacemos',
      apps: 'Apps',
      company: 'Empresa',
      connect: 'Conecta',
    },
    links: {
      about: 'Nosotros',
      customDev: 'Desarrollo a medida',
      atlassian: 'Atlassian',
      marketplaceApps: 'Apps en el Marketplace',
      apps: 'Apps',
      blog: 'Blog',
      docs: 'Wiki',
      studio: 'Estudio de Juegos',
      contact: 'Contacto',
      support: 'Portal de soporte',
      marketplace: 'Atlassian Marketplace',
      linkedin: 'LinkedIn',
      rss: 'Feed RSS',
    },
    builtWith: 'Hecho con Astro · Alojado en GitHub Pages',
    copyright: (year: number, siteName: string, location: string) =>
      `© ${year} ${siteName}. ${location}.`,
    company: (legalName: string, cnpj: string) =>
      `Numeric Oasis es el nombre comercial de ${legalName} (CNPJ ${cnpj}).`,
    trademark:
      'Numeric Oasis es una empresa independiente y partner del Atlassian Marketplace. No forma parte de Atlassian y sus apps no son productos de Atlassian. Atlassian, Jira y Confluence son marcas comerciales de Atlassian.',
  },
  apps: {
    priceFree: 'Gratis',
    pricePaid: 'Prueba gratuita en el Marketplace',
    priceTrial: 'Prueba gratuita',
    installOnMarketplace: 'Instalar desde el Atlassian Marketplace',
    viewOnMarketplace: 'Ver en el Marketplace',
    builtFor: 'Pensado para:',
    runsOnAtlassian: 'Construido en Atlassian Forge',
  },
  consent: {
    label: 'Elección sobre cookies',
    body: 'Usamos analítica sin cookies por defecto. Con tu permiso, también medimos qué páginas y anuncios llevan a instalar una app, usando Google.',
    allow: 'Permitir',
    deny: 'Ahora no',
    privacyLabel: 'Leer la política de privacidad',
    privacyHref: '/es/privacy/',
  },
  landing: {
    ctaHeading: 'Pruébalo en tu propio Jira',
    ctaBody: 'Prueba gratuita en el Atlassian Marketplace. Lee tu Jira en vez de editarlo, así que probarlo te cuesta un clic en el Marketplace y nada más.',
  },
  legal: {
    heading: 'Legal',
    privacy: 'Política de privacidad',
    terms: 'Términos del servicio',
    sla: 'Acuerdo de nivel de servicio',
  },
  common: {
    home: 'Inicio',
    skipToContent: 'Saltar al contenido',
    languagePicker: 'Idioma',
    learnMore: 'Más información',
    readMore: 'Seguir leyendo',
    backToTop: 'Volver arriba',
    talkToTheTeam: 'Habla con el equipo',
    getInTouch: 'Contáctanos',
  },
} as const satisfies Dictionary;
