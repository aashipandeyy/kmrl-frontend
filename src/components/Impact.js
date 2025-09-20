import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const Impact = () => {
    const { t } = useLanguage();
    const impacts = ['impact1', 'impact2', 'impact3', 'impact4'];
    const icons = ['fa-clock', 'fa-rocket', 'fa-check-circle', 'fa-users-cog'];
    return (
        <section className="impact" id="impact">
            <div className="container">
                <div className="section-title-container">
                    <h2 className="section-title">{t('impactTitle')}</h2>
                </div>
                <div className="impact-stats">
                    {impacts.map((imp, index) => (
                         <div className="stat-card" key={imp}>
                            <i className={`fas ${icons[index]} stat-icon`}></i>
                            <p className="stat-description">{t(imp)}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
export default Impact;