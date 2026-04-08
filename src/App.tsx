type SupportItem = {
  title: string;
  body: string;
};

type ExploreLink = {
  label: string;
  href: string;
  note: string;
  external?: boolean;
};

type ShowcaseItem = {
  index: string;
  title: string;
  scope: string;
  challenge: string[];
  role: string[];
  outcome: string[];
};

type ContactRoute = {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  note: string;
};

const supportItems: SupportItem[] = [
  {
    title: '[YOUR_SERVICE_AREA_1]',
    body: '[YOUR_SERVICE_DESCRIPTION_1]',
  },
  {
    title: '[YOUR_SERVICE_AREA_2]',
    body: '[YOUR_SERVICE_DESCRIPTION_2]',
  },
  {
    title: '[YOUR_SERVICE_AREA_3]',
    body: '[YOUR_SERVICE_DESCRIPTION_3]',
  },
];

const showcaseItems: ShowcaseItem[] = [
  {
    index: '01',
    title: '[YOUR_PROJECT_1]',
    scope: '[YOUR_SCOPE_1]',
    challenge: [
      '[YOUR_PROJECT_1_CHALLENGE_POINT_1]',
      '[YOUR_PROJECT_1_CHALLENGE_POINT_2]',
    ],
    role: [
      '[YOUR_PROJECT_1_ROLE_POINT_1]',
      '[YOUR_PROJECT_1_ROLE_POINT_2]',
    ],
    outcome: [
      '[YOUR_PROJECT_1_OUTCOME_POINT_1]',
      '[YOUR_PROJECT_1_OUTCOME_POINT_2]',
    ],
  },
  {
    index: '02',
    title: '[YOUR_PROJECT_2]',
    scope: '[YOUR_SCOPE_2]',
    challenge: [
      '[YOUR_PROJECT_2_CHALLENGE_POINT_1]',
      '[YOUR_PROJECT_2_CHALLENGE_POINT_2]',
    ],
    role: [
      '[YOUR_PROJECT_2_ROLE_POINT_1]',
      '[YOUR_PROJECT_2_ROLE_POINT_2]',
    ],
    outcome: [
      '[YOUR_PROJECT_2_OUTCOME_POINT_1]',
      '[YOUR_PROJECT_2_OUTCOME_POINT_2]',
    ],
  },
  {
    index: '03',
    title: '[YOUR_PROJECT_3]',
    scope: '[YOUR_SCOPE_3]',
    challenge: [
      '[YOUR_PROJECT_3_CHALLENGE_POINT_1]',
      '[YOUR_PROJECT_3_CHALLENGE_POINT_2]',
    ],
    role: [
      '[YOUR_PROJECT_3_ROLE_POINT_1]',
      '[YOUR_PROJECT_3_ROLE_POINT_2]',
    ],
    outcome: [
      '[YOUR_PROJECT_3_OUTCOME_POINT_1]',
      '[YOUR_PROJECT_3_OUTCOME_POINT_2]',
    ],
  },
];

const exploreLinks: ExploreLink[] = [
  {
    label: 'LinkedIn',
    href: '#',
    note: 'Replace with [YOUR_LINKEDIN_URL]',
    external: false,
  },
  {
    label: 'GitHub',
    href: '#',
    note: 'Replace with [YOUR_GITHUB_URL]',
    external: false,
  },
  {
    label: 'Portfolio',
    href: '#',
    note: 'Replace with [YOUR_SITE_URL]',
    external: false,
  },
  {
    label: 'Email',
    href: 'mailto:[YOUR_PUBLIC_EMAIL]',
    note: 'Replace with [YOUR_PUBLIC_EMAIL]',
  },
  {
    label: 'Other',
    href: '#',
    note: 'Replace with [YOUR_OTHER_LINK]',
    external: false,
  },
];

const contactRoutes: ContactRoute[] = [
  {
    title: 'Primary contact route',
    description:
      'Use this card for the public contact path you want visitors to use first.',
    primaryLabel: '[YOUR_PRIMARY_CTA_1]',
    primaryHref: '#',
    note: '[YOUR_CONTACT_NOTE_1]',
  },
  {
    title: 'Secondary contact route',
    description:
      'Use this card for a second public-safe contact path if you want a backup option.',
    primaryLabel: '[YOUR_SECONDARY_CTA_1]',
    primaryHref: '#',
    note: '[YOUR_CONTACT_NOTE_2]',
  },
];

function App() {
  return (
    <div className="page-shell">
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">[YOUR_ROLE]</p>
            <p className="hero-brand">[YOUR_NAME]</p>
            <h1 className="hero-headline">
              <span className="hero-headline-line">[YOUR_HEADLINE_LINE_1]</span>
              <span className="hero-headline-line hero-headline-keep">[YOUR_HEADLINE_LINE_2]</span>
              <span className="hero-headline-line hero-headline-keep">[YOUR_HEADLINE_LINE_3]</span>
            </h1>
            <p className="hero-body">[YOUR_BIO]</p>
            <p className="hero-meta">[YOUR_STACK]</p>
            <p className="hero-alias-note">
              Fill `docs/ai/profile/` and replace every placeholder token before publishing.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Contact
              </a>
              <a className="button button-secondary" href="#selected-work">
                Selected work
              </a>
            </div>
          </div>

          <aside className="hero-visual">
            <div className="portrait-panel">
              <div className="portrait-image-wrap">
                <div className="portrait-image template-visual" aria-label="Template placeholder">
                  <p className="template-visual-kicker">Template Visual</p>
                  <p className="template-visual-title">Replace with your own photo, illustration, or brand graphic</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <main className="page">
        <section className="support-section section-shell">
          <div className="section-heading">
            <p className="section-kicker">What this template is for</p>
            <h2>Show the services and strengths you want this site to signal</h2>
            <p>
              Replace these cards with concise public-safe descriptions of the work you want to
              attract.
            </p>
          </div>

          <div className="support-grid">
            {supportItems.map((item) => (
              <article key={item.title} className="support-item">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="selected-work" className="showcase-section section-shell">
          <div className="section-heading showcase-heading">
            <p className="section-kicker">Selected work</p>
            <h2>Use public-safe project stories that prove how you think and deliver</h2>
            <p>
              Keep each story short, credible, and safe to publish.
            </p>
          </div>

          <div className="showcase-rail">
            {showcaseItems.map((item) => (
              <article key={item.title} className="showcase-row">
                <div className="showcase-intro">
                  <p className="showcase-index">{item.index}</p>
                  <div>
                    <h3>{item.title}</h3>
                    <p className="showcase-scope">{item.scope}</p>
                  </div>
                </div>

                <div className="showcase-columns">
                  <div className="showcase-column">
                    <p className="showcase-label">Challenge</p>
                    <ul className="bullet-list">
                      {item.challenge.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="showcase-column">
                    <p className="showcase-label">Role</p>
                    <ul className="bullet-list">
                      {item.role.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="showcase-column">
                    <p className="showcase-label">Outcome</p>
                    <ul className="bullet-list">
                      {item.outcome.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="explore-section section-shell">
          <div className="section-heading">
            <p className="section-kicker">Links</p>
            <h2>Add only the public profiles and contact paths you actually want to share</h2>
          </div>

          <div className="explore-grid">
            {exploreLinks.map((item) => (
              <a
                key={item.label}
                className="explore-link"
                href={item.href}
                target={item.external === false ? undefined : '_blank'}
                rel={item.external === false ? undefined : 'noreferrer'}
              >
                <span>{item.label}</span>
                <small>{item.note}</small>
              </a>
            ))}
          </div>
        </section>

        <section id="contact" className="cta-section">
          <div className="section-heading cta-heading">
            <p className="section-kicker">Contact</p>
            <h2>Give visitors a clear next step</h2>
            <p>
              Keep these routes public-safe and easy to understand.
            </p>
          </div>

          <div className="contact-grid">
            {contactRoutes.map((route) => (
              <article key={route.title} className="contact-route">
                <h3>{route.title}</h3>
                <p>{route.description}</p>
                <div className="contact-actions">
                  <a
                    className="button button-primary"
                    href={route.primaryHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {route.primaryLabel}
                  </a>
                  {route.secondaryHref ? (
                    <a
                      className="button button-secondary"
                      href={route.secondaryHref}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {route.secondaryLabel}
                    </a>
                  ) : null}
                </div>
                <p className="contact-note">{route.note}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
