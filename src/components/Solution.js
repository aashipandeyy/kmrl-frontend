import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const Solution = () => {
    const { t } = useLanguage();
    // We now have a more structured array for easier mapping
    const solutions = [
        { key: 'solution1', icon: 'fa-file-import' },
        { key: 'solution2', icon: 'fa-cogs' },
        { key: 'solution3', icon: 'fa-file-alt' },
        { key: 'solution4', icon: 'fa-tags' },
        { key: 'solution5', icon: 'fa-search' },
        { key: 'solution6', icon: 'fa-history' },
        { key: 'solution7', icon: 'fa-chart-line' }
    ];

    return (
        <section className="solution" id="solution">
            <div className="container">
                <div className="section-title-container">
                    <h2 className="section-title">{t('solutionTitle')}</h2>
                </div>
                <div className="solution-grid">
                    {solutions.map((sol) => (
                        <div className="solution-card" key={sol.key}>
                            <h3><i className={`fas ${sol.icon}`}></i> {t(sol.key)}</h3>
                            {/* The description is now back and translated */}
                            <p>{t(`${sol.key}Desc`)}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
export default Solution;