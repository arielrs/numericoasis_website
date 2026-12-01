import type { ReviewsCopy } from './en';

export const es = {
  meta: {
    crumb: 'Reseñas',
    title: 'Reseña nuestras apps en el Atlassian Marketplace',
    metaDescription:
      'Escribe una reseña de OnBudget, Astrolink, Configuration Monitor, Atelier o Expanded Macro Collection en el Marketplace, o abre una solicitud de soporte.',
    description:
      'Un solo lugar para reseñar cualquier app de Numeric Oasis en el Atlassian Marketplace: OnBudget, Astrolink, Configuration Monitor, Atelier y Expanded Macro Collection. El portal de soporte está junto a cada enlace de reseña, porque un problema merece una solución, no solo una calificación.',
  },
  hero: {
    eyebrow: 'Reseñas',
    headline: '¿Usaste una de nuestras apps? Cuenta a otros admins lo que encontraste.',
    lede: 'Las reseñas del Marketplace son lo que los admins de Jira y Confluence leen al decidir si una app merece una prueba. Unas pocas frases sobre para qué usaste una app, y qué hizo o dejó de hacer, ayudan más que cualquier página que pudiéramos escribir sobre nosotros mismos.',
    honesty:
      'Escribe lo que corresponda a tu experiencia, buena o mala. Leemos todas las reseñas, respondemos en la propia página de la app y no se ofrece nada a cambio de una. Si algo está roto, el portal de soporte de abajo es el camino más rápido a la solución.',
  },
  card: {
    reviewCta: 'Escribir una reseña',
    supportCta: '¿Algo no funciona? Abre una solicitud de soporte',
  },
  how: {
    label: 'Cómo funciona',
    account:
      'Las reseñas se escriben en el Atlassian Marketplace con tu cuenta de Atlassian, en la página de la app que usaste. Los enlaces de arriba llevan directo a la pestaña de reseñas de cada página.',
    support:
      'Una reseña no es un canal de soporte: no podemos responder a una reseña con una corrección. Si una app se comporta mal, abre una solicitud en el portal de soporte y esta recibe un ticket, una cola y una respuesta.',
  },
} as const satisfies ReviewsCopy;
