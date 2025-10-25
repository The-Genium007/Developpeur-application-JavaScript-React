import { useState } from "react";
import "../styles/components/_slider.scss";

function Slider({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="slider">
      <img
        src={images[currentIndex]}
        alt={`Slide ${currentIndex + 1}`}
        className="picture"
      />

      <div className="command">
        <button className="btn-left" onClick={prevSlide}>{"<"}</button>
        <span className="counter">
          {currentIndex + 1} / {images.length}
        </span>
        <button className="btn-right" onClick={nextSlide}>{">"}</button>
      </div>
    </div>
  );
}

export default Slider;
