import React, { useState } from 'react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  
  const galleryImages = [
    { id: 1, src: "style1.jpeg" },
    { id: 2, src: "style2.jpeg" },
    { id: 3, src: "style3.jpeg" },
    { id: 4, src: "style4.jpeg" },
    { id: 5, src: "style5.jpeg" },
    { id: 6, src: "style6.jpeg" },
    { id: 7, src: "style7.jpeg" },
    { id: 8, src: "style8.jpeg" },
    { id: 9, src: "style9.jpeg" },
    { id: 10, src: "style10.jpeg" },
    { id: 11, src: "style11.jpeg" },
    { id: 12, src: "style12.jpeg" },
    { id: 13, src: "style13.jpeg" },
    { id: 14, src: "style14.jpeg" },
    { id: 15, src: "style15.jpeg" },
    { id: 16, src: "style16.jpeg" },
    { id: 17, src: "style17.jpeg" },
    { id: 18, src: "style18.jpeg" },
    { id: 19, src: "style19.jpeg" },
    { id: 20, src: "style20.jpeg" },
    { id: 21, src: "style21.jpeg" },
    { id: 22, src: "style22.jpeg" },
    { id: 23, src: "style23.jpeg" },
    { id: 24, src: "style24.jpeg" },
    { id: 25, src: "style25.jpeg" },
    { id: 26, src: "style26.jpeg" },
    { id: 27, src: "style27.jpeg" },
    { id: 28, src: "style28.jpeg" },
    { id: 29, src: "style29.jpeg" },
    { id: 30, src: "style30.jpeg" },
    { id: 31, src: "style31.jpeg" },
    { id: 32, src: "style32.jpeg" },
    { id: 33, src: "style33.jpeg" },
    { id: 34, src: "style34.jpeg" },
    { id: 35, src: "style35.jpeg" },
    { id: 36, src: "style36.jpeg" },
    { id: 37, src: "style37.jpeg" },
    { id: 38, src: "style38.jpeg" },
    { id: 39, src: "style39.jpeg" },
    { id: 40, src: "style40.jpeg" },
    { id: 41, src: "style41.jpeg" },
    { id: 42, src: "style42.jpeg" }
  ];

  return (
    <main>
      <section id="gallery">
        <h2>Our Beautiful Creations</h2>
        <p>Scroll through our gallery to see some of our recent work!</p>
        
        {/* Gallery Grid */}
        <div className="gallery-grid">
          {galleryImages.map((image) => (
            <div key={image.id} className="gallery-item" onClick={() => setSelectedImage(image)}>
              <img 
                src={image.src} 
                alt={`Gallery ${image.id}`} 
                width="300" 
                height="300" 
                style={{objectFit: 'cover', borderRadius: '10px'}} 
              />
            </div>
          ))}
        </div>

        {/* Client Showcase */}
        <div className="client-showcase" style={{marginTop: '60px', textAlign: 'center'}}>
          <h3>Client Showcase</h3>
          <p>Tag us @styledbykoss to be featured!</p>
        </div>

        {/* Modal for enlarged view */}
        {selectedImage && (
          <div className="modal" onClick={() => setSelectedImage(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <img 
                src={selectedImage.src} 
                alt={`Gallery ${selectedImage.id}`} 
                width="500" 
                style={{objectFit: 'contain', borderRadius: '10px'}} 
              />
            </div>
          </div>
        )}
      </section>
    </main>
  );
};

export default Gallery;