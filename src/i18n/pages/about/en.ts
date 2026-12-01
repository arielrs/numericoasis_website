export const en = {
  meta: {
    crumb: 'About',
    title: 'About us, and what each app stores',
    metaDescription:
      'Who builds our Atlassian Marketplace apps, how they run inside Atlassian, and exactly what each app stores. The page to hand to your security review.',
    description:
      'Numeric Oasis is a partner in the Atlassian Marketplace, building Forge apps for Jira and Confluence Cloud from Canoas, Brazil. How we build, what each app stores, and how to reach us.',
  },
  hero: {
    eyebrow: 'About Numeric Oasis',
    headline: 'The team behind the software.',
    lede: 'We build custom software, migrate and extend Jira and Confluence, publish Forge apps on the Atlassian Marketplace, and make a game in our own studio. This page is about who we are and how we build, and, for every app, exactly what it stores.',
  },
  standing: {
    eyebrow: 'Where we stand',
    headline: 'A partner in the Atlassian Marketplace.',
    paragraphs: [
      'Everything we publish goes through the Atlassian Marketplace, which means Atlassian handles licensing, billing and distribution, and you buy our apps the same way you buy any other. Our vendor page lists everything we have published.',
      "Every app we ship runs entirely on Atlassian Forge, which is what makes it eligible for Atlassian's Runs on Atlassian program: the code executes inside Atlassian infrastructure. Every request runs inside Atlassian, and what is yours stays on your site.",
      'Numeric Oasis is the trading name of A&S Consultoria e Tecnologia Ltda, a company registered in Brazil (CNPJ 47.129.177/0001-56). We are independent: Numeric Oasis is not part of Atlassian, and the apps are our own products, not Atlassian ones.',
    ],
    link: 'Our Marketplace vendor page',
  },
  build: {
    eyebrow: 'How we build',
    headline: 'Built to pass your security review.',
    paragraphs: [
      'Forge means our code runs inside Atlassian infrastructure rather than on a server of ours. Your reviewer assesses one platform they have already approved, documents one boundary that your data never crosses, and finds nothing of yours in a database we operate. Most of the questionnaire is answered by where the code runs.',
      'Permissions follow the same principle. Each app asks for the scopes it needs to do its job, and each one says on its own page exactly what it stores. The table below puts every app side by side, so you can check them all in one place.',
    ],
  },
  dataTable: {
    eyebrow: 'What each app stores',
    headline: 'Per app, in plain terms.',
    lede: 'Half of our apps read your content and keep none of it. The ones that do hold personal data hold it because the job requires it: an acknowledgement that does not name who acknowledged it is not an acknowledgement, an audit log that does not name who made the change is not an audit log, and a shared budget report has to say whose it is and who it is shared with.',
    columns: {
      app: 'App',
      host: 'Host',
      personalData: 'Stores personal data',
    },
    yes: 'Yes, by design',
    no: 'No',
  },
  support: {
    eyebrow: 'Support',
    headline: 'One portal, three languages.',
    body: 'Support for every app goes through the same Jira Service Management portal, so requests land in a queue rather than an inbox. We answer in English, Portuguese and Spanish.',
    link: 'Open the support portal',
  },
  name: {
    eyebrow: 'The name',
    headline: 'Why Numeric Oasis',
    intro: 'The name has two halves, and both mean something.',
    numericLabel: 'Numeric',
    numeric:
      'is the engineering side. Rigour, data you can trust, decisions backed by something other than guesswork. It is what makes us careful about the details that decide whether a platform still works in year three: the audit trail that proves what changed, the permission check that holds when someone shares a report, the field cleanup that does not break a screen scheme.',
    oasisLabel: 'Oasis',
    oasis:
      'is what we want the apps to feel like. Most Atlassian admins who find us are already buried: too many apps, too many half-finished configurations, too many vendors they cannot get on a call. We try to be the opposite of that. One job per app, claims you can check against the listing, and direct contact with the people who write the code.',
    close: 'Software that makes the technical part calm.',
  },
  where: {
    eyebrow: 'Where we are',
    headlinePrefix: 'Working from',
    paragraphs: [
      'Our customers work in different time zones, so most of our work is asynchronous and most of our asynchronous is in writing. That gives everyone predictable response windows without pushing anyone into a bad-hour call.',
    ],
    contactLead: 'Reach us at',
    contactMid: 'or through our',
    contactLink: 'contact page',
  },
} as const;

export type AboutCopy = import('../../shape').Shape<typeof en>;
