import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const Contact = () => {
    const { t } = useLanguage();
    
    // Mock handler for the form submission
    const handleFormSubmit = (e) => {
        e.preventDefault();
        alert("Thank you for your feedback!");
        e.target.reset();
    };

    return (
        <section className="contact" id="contact">
            <div className="container">
                <div className="section-title-container"><h2 className="section-title">{t('contactTitle')}</h2></div>
                <p style={{ textAlign: 'center', maxWidth: '800px', margin: '-2rem auto 2rem auto' }}>{t('contactSubtitle')}</p>
                <div className="problem-grid">
                    <div className="contact-card">
                        <h3>{t('contactDemo')}</h3>
                        <a href="#" className="contact-button">Book Demo</a>
                    </div>
                    <div className="contact-card">
                        <h3>{t('contactTech')}</h3>
                        <a href="#" className="contact-button">Contact Tech Team</a>
                    </div>
                    <div className="contact-card">
                        <h3>{t('contactPartner')}</h3>
                        <a href="#" className="contact-button">Partner with Us</a>
                    </div>
                </div>

                {/* The "Help Us Improve" form is now back and translated */}
                <div className="improvement-form">
                    <h3>{t('formTitle')}</h3>
                    <p style={{ textAlign: 'center', marginBottom: '2rem' }}>{t('formSubtitle')}</p>
                    <form onSubmit={handleFormSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">{t('formNameLabel')}</label>
                            <input type="text" id="name" name="name" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="department">{t('formDeptLabel')}</label>
                            <input type="text" id="department" name="department" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">{t('formEmailLabel')}</label>
                            <input type="email" id="email" name="email" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="feedback">{t('formFeedbackLabel')}</label>
                            <textarea id="feedback" name="feedback" required></textarea>
                        </div>
                        <button type="submit" className="submit-button">{t('formButton')}</button>
                    </form>
                </div>
            </div>
        </section>
    );
};
export default Contact;