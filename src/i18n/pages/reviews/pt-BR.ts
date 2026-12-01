import type { ReviewsCopy } from './en';

export const ptBR = {
  meta: {
    crumb: 'Avaliações',
    title: 'Avalie nossos apps no Atlassian Marketplace',
    metaDescription:
      'Escreva uma avaliação de OnBudget, Astrolink, Configuration Monitor, Atelier ou Expanded Macro Collection no Marketplace, ou abra um chamado de suporte.',
    description:
      'Um só lugar para avaliar qualquer app da Numeric Oasis no Atlassian Marketplace: OnBudget, Astrolink, Configuration Monitor, Atelier e Expanded Macro Collection. O portal de suporte fica ao lado de cada link de avaliação, porque um problema merece uma correção, não só uma nota.',
  },
  hero: {
    eyebrow: 'Avaliações',
    headline: 'Usou um dos nossos apps? Conte a outros admins o que encontrou.',
    lede: 'As avaliações do Marketplace são o que admins de Jira e Confluence leem na hora de decidir se um app vale um teste. Algumas frases sobre para que você usou um app, e o que ele fez ou deixou de fazer, ajudam mais do que qualquer página que pudéssemos escrever sobre nós mesmos.',
    honesty:
      'Escreva o que corresponder à sua experiência, boa ou ruim. Lemos todas as avaliações, respondemos na própria página do app e nada é oferecido em troca de uma. Se algo está quebrado, o portal de suporte abaixo é o caminho mais rápido para a correção.',
  },
  card: {
    reviewCta: 'Escrever uma avaliação',
    supportCta: 'Algo não funciona? Abra um chamado de suporte',
  },
  how: {
    label: 'Como funciona',
    account:
      'As avaliações são escritas no Atlassian Marketplace com a sua conta Atlassian, na página do app que você usou. Os links acima levam direto à aba de avaliações de cada página.',
    support:
      'Uma avaliação não é um canal de suporte: não conseguimos responder a uma avaliação com uma correção. Se um app está se comportando mal, abra um chamado no portal de suporte e ele ganha um ticket, uma fila e uma resposta.',
  },
} as const satisfies ReviewsCopy;
