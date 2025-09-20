import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import kmrlLogo from '../images/kmrl-logo.png';

const Header = ({ onLoginClick }) => {
  const { language, toggleLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header>
      <nav className="container header-content">
        <div className="logo-container">
          <img src={kmrlLogo} alt="Kochi Metro Rail Limited Logo" className="logo-img" />
          <div className="logo-text">
            <span className="logo-title-malayalam">കൊച്ചി മെട്രോ റെയിൽ<br />ലിമിറ്റഡ്</span>
            <span className="logo-title-english">Kochi Metro Rail Limited</span>
          </div>
        </div>

        <button className="hamburger-menu" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle Menu">
            <i className={isMenuOpen ? "fas fa-times" : "fas fa-bars"}></i>
        </button>

        <div className={isMenuOpen ? "nav-menu active" : "nav-menu"}>
            <ul className="nav-links">
              <li><a href="#home" onClick={() => setIsMenuOpen(false)}>{t('navHome')}</a></li>
              <li><a href="#challenges" onClick={() => setIsMenuOpen(false)}>{t('navChallenges')}</a></li>
              {/* THIS IS THE LINE THAT FIXES THE ERROR */}
              <li><a href="#solution" onClick={() => setIsMenuOpen(false)}>{t('navSolution')}</a></li>
              <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>{t('navContact')}</a></li>
            </ul>
            <div className="header-right-controls">
              <button onClick={toggleLanguage} className="language-toggle">
                <i className="fas fa-language"></i>
                {language === 'en' ? 'മലയാളം' : 'English'}
              </button>
              <div className="auth-buttons">
                <a href="#" onClick={onLoginClick} className="auth-button login-btn">{t('login')}</a>
                <a href="#" onClick={onLoginClick} className="auth-button signup-btn">{t('signUp')}</a>
              </div>
            </div>
        </div>
      </nav>
    </header>
  );
};
export default Header;