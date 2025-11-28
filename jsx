import React, { useState } from "react";
import "./App.css";

const images = [
  "https://picsum.photos/300?1",
  "https://picsum.photos/300?2",
  "https://picsum.photos/300?3",
  "https://picsum.photos/300?4",
  "https://picsum.photos/300?5",
  "https://picsum.photos/300?6"
];

function App() {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="gallery-container">
      <h2>Student Project Gallery</h2>

      <div className="gallery-grid">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="project"
            onClick={() => setSelectedImg(img)}
            className="gallery-img"
          />
        ))}
      </div>

      {selectedImg && (
        <div className="modal" onClick={() => setSelectedImg(null)}>
          <img src={selectedImg} alt="full-view" className="modal-img" />
        </div>
      )}
    </div>
  );
}

export default App;
