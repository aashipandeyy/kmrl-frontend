import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const Challenges = () => {
  const { t } = useLanguage();
  return (
    <section className="problem" id="challenges">
      <div className="container">
        <div className="section-title-container">
          <h2 className="section-title">{t('challengesTitle')}</h2>
        </div>
        <div className="problem-grid">
          <div className="problem-card"><h3>{t('challenge1Title')}</h3><p>{t('challenge1Desc')}</p></div>
          <div className="problem-card"><h3>{t('challenge2Title')}</h3><p>{t('challenge2Desc')}</p></div>
          <div className="problem-card"><h3>{t('challenge3Title')}</h3><p>{t('challenge3Desc')}</p></div>
          <div className="problem-card"><h3>{t('challenge4Title')}</h3><p>{t('challenge4Desc')}</p></div>
          <div className="problem-card"><h3>{t('challenge5Title')}</h3><p>{t('challenge5Desc')}</p></div>
          <div className="problem-card"><h3>{t('challenge6Title')}</h3><p>{t('challenge6Desc')}</p></div>
        </div>
      </div>
    </section>
  );
};
export default Challenges;