import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import kmrlLogo from '../images/kmrl-logo.png';

const mockApiLogin = (email) => {
    const lowerCaseEmail = email.toLowerCase();
    if (lowerCaseEmail.includes('admin')) return { name: 'Admin User', role: 'Admin' };
    if (lowerCaseEmail.includes('finance')) return { name: 'Finance User', role: 'Finance Department' };
    if (lowerCaseEmail.includes('electrical')) return { name: 'Electrical User', role: 'Electrical & Mechanical' };
    if (lowerCaseEmail.includes('operations')) return { name: 'Operations User', role: 'Operations Department' };
    return { name: 'KMRL Staff', role: 'Employee' };
};

const LoginPage = ({ onLoginSuccess, onGoHome }) => {
    const { language, toggleLanguage, t } = useLanguage();
    const [isLoginView, setIsLoginView] = useState(true);
    const [email, setEmail] = useState('');
    
    // This is a mock signup handler for the prototype
    const handleSignupSubmit = (e) => {
        e.preventDefault();
        alert("Signup functionality is for demonstration only. Please use the Login tab.");
    };
    
    const handleSubmit = (e) => { e.preventDefault(); if (email) { onLoginSuccess(mockApiLogin(email)); } else { alert('Please enter an email.'); } };
    const handleBackClick = (e) => { e.preventDefault(); onGoHome(); };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-header">
                    <img src={kmrlLogo} alt="KMRL Logo" className="logo-img" />
                    <h2>{t('heroTitle')}</h2>
                </div>
                <div className="login-language-toggle">
                    <button onClick={toggleLanguage}>{language === 'en' ? 'മലയാളം' : 'English'}</button>
                </div>
                <div className="form-toggle">
                    <button onClick={() => setIsLoginView(true)} className={isLoginView ? 'active' : ''}>{t('login')}</button>
                    <button onClick={() => setIsLoginView(false)} className={!isLoginView ? 'active' : ''}>{t('signUp')}</button>
                </div>
                {isLoginView ? (
                    <form onSubmit={handleSubmit}>
                        <h3>{t('loginTitle')}</h3><p>{t('loginTest')}</p>
                        <div className="form-group"><label htmlFor="login-email">{t('emailLabel')}</label><input type="email" id="login-email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
                        <div className="form-group"><label htmlFor="login-password">{t('passwordLabel')}</label><input type="password" id="login-password" required /></div>
                        <button type="submit" className="submit-button">{t('login')}</button>
                    </form>
                ) : ( 
                    // THIS IS THE NEW, COMPLETE SIGNUP FORM
                    <form onSubmit={handleSignupSubmit}>
                        <h3>{t('createAccountTitle')}</h3>
                        <div className="form-group">
                            <label htmlFor="signup-name">{t('fullNameLabel')}</label>
                            <input type="text" id="signup-name" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="signup-email">{t('emailLabel')}</label>
                            <input type="email" id="signup-email" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="signup-password">{t('passwordLabel')}</label>
                            <input type="password" id="signup-password" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="confirm-password">{t('confirmPasswordLabel')}</label>
                            <input type="password" id="confirm-password" required />
                        </div>
                        <button type="submit" className="submit-button">{t('signUp')}</button>
                    </form> 
                )}
                <div className="back-to-home"><a href="#" onClick={handleBackClick}>{t('backToHome')}</a></div>
            </div>
        </div>
    );
};
export default LoginPage;