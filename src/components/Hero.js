import React, { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import kmrl2 from '../images/kmrl-2.jpg';
import kmrl3 from '../images/kmrl-3.jpg';
import kmrl4 from '../images/kmrl-4.jpg';
import kmrl5 from '../images/kmrl-5.jpg';

const heroImages = [kmrl2, kmrl3, kmrl4, kmrl5];

const Hero = () => {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const handleNext = useCallback(() => { setCurrentIndex((prev) => (prev === heroImages.length - 1 ? 0 : prev + 1)); }, []);
  const handlePrev = () => { setCurrentIndex((prev) => (prev === 0 ? heroImages.length - 1 : prev - 1)); };
  const handlePauseToggle = () => { setIsPaused(!isPaused); };
  useEffect(() => { if (!isPaused) { const timer = setInterval(handleNext, 4000); return () => clearInterval(timer); } }, [currentIndex, isPaused, handleNext]);

  return (
    <section className="hero" id="home">
      <div className="hero-slideshow">
        <div className="slideshow-inner" style={{ transform: `translateX(-${currentIndex * 25}%)` }}>
          {heroImages.map((src, index) => (<div className="slide" key={index} style={{ backgroundImage: `url(${src})` }} />))}
        </div>
      </div>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>{t('heroTitle')}</h1>
        <p>{t('heroSubtitle')}</p>
        <a href="#solution" className="cta-button">{t('heroButton')}</a>
      </div>
      <div className="slideshow-controls">
        <button className="control-btn" onClick={handlePrev}><i className="fas fa-chevron-left"></i></button>
        <button className="control-btn" onClick={handlePauseToggle}>{isPaused ? <i className="fas fa-play"></i> : <i className="fas fa-pause"></i>}</button>
        <button className="control-btn" onClick={handleNext}><i className="fas fa-chevron-right"></i></button>
      </div>
      <div className="marquee-container"><marquee>Latest News: Phase II expansion work is proceeding as per schedule.</marquee></div>
    </section>
  );
};
export default Hero;