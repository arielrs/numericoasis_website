export const en = {
  meta: {
    crumb: 'Reviews',
    title: 'Review our apps on the Atlassian Marketplace',
    metaDescription:
      'Write a Marketplace review for OnBudget, Astrolink, Configuration Monitor, Atelier or Expanded Macro Collection, or open a support request instead.',
    description:
      'One place to review any Numeric Oasis app on the Atlassian Marketplace: OnBudget, Astrolink, Configuration Monitor, Atelier and Expanded Macro Collection. The support portal is right beside every review link, because a problem deserves a fix, not just a rating.',
  },
  hero: {
    eyebrow: 'Reviews',
    headline: 'Used one of our apps? Tell other admins what you found.',
    lede: 'Marketplace reviews are what Jira and Confluence admins read when they decide whether an app is worth a trial. A few sentences about what you used an app for, and what it did or did not do, help more than any page we could write about ourselves.',
    honesty:
      'Write whatever matches your experience, good or bad. We read every review, we answer on the listing, and nothing is offered in exchange for one. If something is broken, the support portal below gets it fixed fastest.',
  },
  card: {
    reviewCta: 'Write a review',
    supportCta: 'Something not working? Open a support request',
  },
  how: {
    label: 'How it works',
    account:
      'Reviews are written on the Atlassian Marketplace with your Atlassian account, on the listing of the app you used. The links above land directly on each listing’s reviews tab.',
    support:
      'A review is not a support channel: we cannot reply to a review with a fix. If an app is misbehaving, open a request in the support portal and it gets a ticket, a queue and an answer.',
  },
} as const;

export type ReviewsCopy = import('../../shape').Shape<typeof en>;
