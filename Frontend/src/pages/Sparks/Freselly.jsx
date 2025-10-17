import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import axios from "axios";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const PrevArrow = ({ className, onClick, currentSlide }) => (
  <div
    className={`${className} ml-10 z-10 ${currentSlide === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
    onClick={currentSlide === 0 ? null : onClick}
  />
);

const NextArrow = ({ className, onClick, currentSlide, slideCount, slidesToShow }) => (
  <div
    className={`${className} mr-10 z-10  ${currentSlide >= slideCount - slidesToShow ? "opacity-50 cursor-not-allowed" : ""}`}
    onClick={currentSlide >= slideCount - slidesToShow ? null : onClick}
  />
);


const Freselly = () => {
       
   const [movies, setMovies] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const slidesToShow = 4;

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/v1/MovieRoute/freselly")
      .then((response) => {
        setMovies(response.data);
      })
      .catch((error) => {
        console.error("Error fetching movies:", error);
      });
  }, []);

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow,
    slidesToScroll: 2,
    arrows: true,
    beforeChange: (oldIndex, newIndex) => setCurrentSlide(newIndex),
    prevArrow: <PrevArrow currentSlide={currentSlide} />,
    nextArrow: (
      <NextArrow
        currentSlide={currentSlide}
        slideCount={movies.length}
        slidesToShow={slidesToShow}
      />
    ),
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 }
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 }
      }
    ]
  };
  return (
      <div>
       <div className="p-4 pb-6">
      <h2 className="text-xl font-bold">Freshly Dropped</h2>
      <Slider {...settings}>
        {movies.map((movie, index) => (
          <div key={index} className="p-1">
            <div className="bg-gray-800 text-white  shadow-md overflow-hidden">
              <img
                src={movie.image.url}
                alt={movie.title}
                className="w-full h-60 object-cover"
              />
            </div>
          </div>
        ))}
      </Slider>
    </div>
    </div>
  )
}

export default Freselly
