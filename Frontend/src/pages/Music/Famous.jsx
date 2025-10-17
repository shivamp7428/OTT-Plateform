import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import axios from "axios";
import { FaCaretRight } from "react-icons/fa6";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const PrevArrow = ({ className, onClick, currentSlide }) => (
  <div
    className={`${className} ml-10 z-10 ${
      currentSlide === 0 ? "opacity-50 cursor-not-allowed" : ""
    }`}
    onClick={currentSlide === 0 ? null : onClick}
  />
);


const NextArrow = ({ className, onClick, currentSlide, slideCount, slidesToShow }) => (
  <div
    className={`${className} mr-10 z-10 ${
      currentSlide >= slideCount - slidesToShow ? "opacity-50 cursor-not-allowed" : ""
    }`}
    onClick={currentSlide >= slideCount - slidesToShow ? null : onClick}
  />
);

const Famous = () => {
    const [songs, setSongs] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const slidesToShow = 7;

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/v1/Song/popular")
      .then((response) => {
        setSongs(response.data);
      })
      .catch((error) => {
        console.error("Error fetching songs:", error);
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
        slideCount={songs.length}
        slidesToShow={slidesToShow}
      />
    ),
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 600, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };
  return (
   <div className="  m-10">
      <h2 className="text-xl font-bold m-2">Popular albums and Singles</h2>
     
<Slider {...settings}>
  {songs.map((song, index) => (
    <div
      key={index}
      className="p-1 mr-5 m-2 hover:bg-[rgb(62,54,54)] rounded-xl group cursor-pointer"
    >
      <div className="relative text-white shadow-md overflow-hidden rounded-xl">
        <img
          src={song.img}
          alt={song.title}
          className="w-full h-52 object-cover rounded-xl"
        />
      <h1 className="w-12 h-12 flex items-center justify-center text-black absolute bottom-5 right-5 bg-green-600 rounded-full text-xl opacity-0 translate-y-3 translate-x-3 transition-all duration-[500ms] ease-out group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-3" >
          <FaCaretRight className="w-8 h-8"/>
      </h1>
      </div>

      <p className="mt-2 text-sm font-semibold hover:underline">{song.title}</p>
      <h1 className="text-gray-400 text-xs mb-5">{song.singer}</h1>
    </div>
  ))}
</Slider>
    </div>
  )
}

export default Famous;
