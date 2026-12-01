import type { Dictionary } from './en';

export const ptBR = {
  site: {
    description:
      'A Numeric Oasis cria apps do Atlassian Marketplace para Jira e Confluence Cloud: controle de orçamento, mapa de dependências, log de auditoria de configuração, design de páginas e aceite de leitura. Também cria software sob medida, faz consultoria Atlassian e mantém um estúdio de jogos.',
    location: 'Canoas, RS, Brasil',
    slogan: 'Software pequeno e terminado, em três frentes.',
  },
  nav: {
    apps: 'Apps',
    guides: 'Guias',
    docs: 'Docs',
    customDev: 'Software sob medida',
    consulting: 'Consultoria Atlassian',
    studio: 'Estúdio de Jogos',
    about: 'Sobre',
    browseApps: 'Conheça os apps',
    toggleMenu: 'Abrir menu',
    mainNavLabel: 'Principal',
    homeAriaLabel: (siteName: string) => `Página inicial de ${siteName}`,
  },
  footer: {
    headings: {
      fronts: 'O que fazemos',
      apps: 'Apps',
      company: 'Empresa',
      connect: 'Conecte-se',
    },
    links: {
      about: 'Sobre',
      customDev: 'Desenvolvimento sob medida',
      atlassian: 'Atlassian',
      marketplaceApps: 'Apps no Marketplace',
      apps: 'Apps',
      blog: 'Blog',
      docs: 'Wiki',
      studio: 'Estúdio de Jogos',
      contact: 'Contato',
      support: 'Portal de suporte',
      marketplace: 'Atlassian Marketplace',
      linkedin: 'LinkedIn',
      rss: 'Feed RSS',
    },
    builtWith: 'Feito com Astro · Hospedado no GitHub Pages',
    copyright: (year: number, siteName: string, location: string) =>
      `© ${year} ${siteName}. ${location}.`,
    company: (legalName: string, cnpj: string) =>
      `Numeric Oasis é o nome fantasia da ${legalName} (CNPJ ${cnpj}).`,
    trademark:
      'A Numeric Oasis é uma empresa independente e parceira no Atlassian Marketplace. Não faz parte da Atlassian, e seus apps não são produtos da Atlassian. Atlassian, Jira e Confluence são marcas comerciais da Atlassian.',
  },
  apps: {
    priceFree: 'Gratuito',
    pricePaid: 'Teste gratuito no Marketplace',
    priceTrial: 'Teste gratuito',
    installOnMarketplace: 'Instalar pelo Atlassian Marketplace',
    viewOnMarketplace: 'Ver no Marketplace',
    builtFor: 'Feito para:',
    runsOnAtlassian: 'Construído em Atlassian Forge',
  },
  consent: {
    label: 'Escolha sobre cookies',
    body: 'Usamos analytics sem cookies por padrão. Com a sua permissão, também medimos quais páginas e anúncios levam à instalação de um app, usando o Google.',
    allow: 'Permitir',
    deny: 'Agora não',
    privacyLabel: 'Ler a política de privacidade',
    privacyHref: '/pt-BR/privacy/',
  },
  landing: {
    ctaHeading: 'Teste no seu próprio Jira',
    ctaBody: 'Teste gratuito no Atlassian Marketplace. Lê o seu Jira em vez de editar, então testar custa um clique no Marketplace e mais nada.',
  },
  legal: {
    heading: 'Jurídico',
    privacy: 'Política de privacidade',
    terms: 'Termos de serviço',
    sla: 'Acordo de nível de serviço',
  },
  common: {
    home: 'Início',
    skipToContent: 'Ir para o conteúdo',
    languagePicker: 'Idioma',
    learnMore: 'Saiba mais',
    readMore: 'Continuar lendo',
    backToTop: 'Voltar ao topo',
    talkToTheTeam: 'Fale com o time',
    getInTouch: 'Entre em contato',
  },
} as const satisfies Dictionary;
