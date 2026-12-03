import { useLanguage } from '../context/LanguageContext.tsx';

export interface AboutPageProps {
  onBackToOpportunities: () => void;
}

export function AboutPage({ onBackToOpportunities }: AboutPageProps) {
  const { language, t } = useLanguage();
  const { about } = t;

  return (
    <article className="about-page" data-testid="about-page">
      <div className="about-page__topbar">
        <button
          type="button"
          className="btn btn--outline"
          onClick={onBackToOpportunities}
          data-testid="about-back-btn"
        >
          <span aria-hidden="true">{language === 'ar' ? '→' : '←'}</span>
          <span>{about.backToOpportunitiesButton}</span>
        </button>
      </div>

      <header className="about-page__header">
        <h2 className="about-page__title">{about.pageTitle}</h2>
        <p className="about-page__subtitle">{about.pageSubtitle}</p>
      </header>

      <section className="about-page__section">
        <h3 className="about-page__section-title">{about.overviewHeading}</h3>
        <p className="about-page__text">{about.overviewText}</p>
      </section>

      <section className="about-page__section">
        <h3 className="about-page__section-title">{about.problemHeading}</h3>
        <p className="about-page__text">{about.problemText}</p>
      </section>

      <section className="about-page__section">
        <h3 className="about-page__section-title">
          {about.targetUsersHeading}
        </h3>
        <div className="about-page__cards-grid">
          {about.targetUsers.map((user) => (
            <div key={user.title} className="about-page__card">
              <h4 className="about-page__card-title">{user.title}</h4>
              <p className="about-page__card-text">{user.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-page__section">
        <h3 className="about-page__section-title">{about.objectivesHeading}</h3>
        <ul className="about-page__list">
          {about.objectives.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ul>
      </section>

      <section className="about-page__section">
        <h3 className="about-page__section-title">{about.featuresHeading}</h3>
        <div className="about-page__cards-grid">
          {about.features.map((feature) => (
            <div key={feature.title} className="about-page__card">
              <h4 className="about-page__card-title">{feature.title}</h4>
              <p className="about-page__card-text">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-page__section">
        <h3 className="about-page__section-title">{about.techHeading}</h3>
        <p className="about-page__text">{about.techIntro}</p>
        <dl className="about-page__tech-grid">
          {about.techStack.map((item) => (
            <div key={item.label} className="about-page__tech-item">
              <dt className="about-page__tech-label">{item.label}</dt>
              <dd className="about-page__tech-value">
                {item.isLtr ? (
                  <bdi className="ltr-inline" dir="ltr">
                    {item.value}
                  </bdi>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="about-page__info-grid">
        <section className="about-page__info-box">
          <h3 className="about-page__info-title">
            {about.dataIntegrityHeading}
          </h3>
          <p className="about-page__text">{about.dataIntegrityText}</p>
        </section>

        <section className="about-page__info-box">
          <h3 className="about-page__info-title">{about.offlineHeading}</h3>
          <p className="about-page__text">{about.offlineText}</p>
        </section>
      </div>

      <section className="about-page__disclaimer">
        <h3 className="about-page__info-title">{about.scopeHeading}</h3>
        <p className="about-page__text">{about.scopeText}</p>
      </section>
    </article>
  );
}
