import React from 'react';

const Gallery = () => {
  const images = [
    { src: '/images/kmrl1.png', alt: "Kochi Metro Train at Palarivattom Station" },
    { src: '/images/kmrl2.png', alt: "Aluva Metro Station Platform" },
    { src: '/images/kmrl3.png', alt: "Kochi Metro approaching Edapally Station" },
    { src: '/images/kmrl4.png', alt: "Cochin University Metro Station" }
  ];

  return (
    <section className="gallery-section">
      <div className="container">
        <div className="section-title-container">
            <h2 className="section-title">Gallery</h2>
        </div>
        <div className="gallery-grid">
          {images.map((image, index) => (
            <div className="gallery-item fade-in" key={index}>
              <img src={image.src} alt={image.alt} loading="lazy" />
              <p>{image.alt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;