import React from 'react';

const Social = () => {
  return (
    <section className="social-media">
      <div className="container">
        <h2 className="section-title fade-in">Connect With Us</h2>
        <p className="fade-in" style={{ color: '#6b7280', fontSize: '1.1rem' }}>
          Follow our journey and stay updated with the latest in document intelligence.
        </p>
        <div className="social-links">
          <a href="https://linkedin.com/company/kmrl-documind" className="social-link fade-in" target="_blank" rel="noopener noreferrer" title="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
          <a href="https://twitter.com/kmrldocumind" className="social-link fade-in" target="_blank" rel="noopener noreferrer" title="Twitter"><i className="fab fa-twitter"></i></a>
          <a href="https://github.com/kmrl-documind" className="social-link fade-in" target="_blank" rel="noopener noreferrer" title="GitHub"><i className="fab fa-github"></i></a>
          <a href="https://youtube.com/kmrldocumind" className="social-link fade-in" target="_blank" rel="noopener noreferrer" title="YouTube"><i className="fab fa-youtube"></i></a>
        </div>
      </div>
    </section>
  );
};

export default Social;