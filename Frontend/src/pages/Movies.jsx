import React, {  useState } from "react";
import { BsFillCaretRightFill } from 'react-icons/bs';
import { FaPlus } from "react-icons/fa6";
import Action from "./Movie/Action";
import Comedy from "./Movie/Comedy";
import Romance from "./Movie/Romance";
import Thriller from "./Movie/Thriller";
import Popular from "./Movie/Popular";
import Kids from "./Movie/Kids";
import Hindi from "./Movie/Hindi";
import Telagu from "./Movie/Telagu";
import Tamil from "./Movie/Tamil";
import Malyalam from "./Movie/Malyalam";
import English from "./Movie/English";

const images = [
  {
    img: "https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/9955/1749046229955-i",
    title: "Parakraam",
    description: "Gear up for the ultimate adventure! Season 20 of Roadies brings unexpected twists, fierce rivalries, and raw emotions like never before.",
  },
  {
    img: "https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/3858/1734512453858-i",
    title: "The falmily Star",
    description: "Dive into the glamorous chaos of Jalsha Parivaar with spicy gossip, candid moments, and exclusive behind-the-scenes drama!",
  },
  {
    img: "https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/4565/1734882994565-i",
    title: "OMG2",
    description: "Prepare to scream! This heart-pounding horror story grips you with chilling suspense and spine-tingling surprises.",
  },
  {
    img: "https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/1507/1721641421507-i",
    title: "Shiddat",
    description: "Step into the battleground where power meets vengeance. Grand Weapon returns with action, drama, and a deadly secret.",
  },
  {
    img: "https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/1824/1734332251824-i",
    title: "Shabaash",
    description: "Laugh out loud with the most hilarious clips that bring smiles, surprises, and emoji-worthy moments!",
  },
  {
    img: "https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/2569/1721199692569-i",
    title: "Super 30",
    description: "A romantic mystery unfolds over one fateful night. Passion, secrets, and unexpected turns await.",
  },
  {
    img: "https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/6445/1734088396445-i",
    title: "Student of year 2",
    description: "Follow Bittu, a clever 10-year-old prankster whose wild imagination and quick thinking keep everyone on their toes!",
  },
  {
    img: "https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/9256/1734266359256-i",
    title: "Dashing CM Bharath",
    description: "In a dark, gothic world, a cursed romance unfolds between a young woman and a mysterious creature from the shadows.",
  }
];


const Movies = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const currentImage = images[currentIndex];

  return (
    <>
      <div className="relative min-h-screen w-full bg-cover bg-center transition-all duration-500">
           <img
           className="absolute md:pl-7 top-0 left-0 w-full h-full object-cover"
           src={currentImage.img}
           alt={currentImage.title}
           />

            <div className="absolute top-70 left-8 bg-opacity-70 text-white rounded-xl p-4 max-w-md">
              <p className="text-blue-600 font-bold">ShivSubStar Special</p>
              <h2 className="text-5xl font-bold">{currentImage.title}</h2>
              <p className="text-xl text-gray-300 font-bold mt-2">{currentImage.description}</p>
              <div className="flex gap-5 mt-20">
                <a
                  href="#"
                  className="flex items-center justify-center gap-2 font-bold font-serif text-xl text-white p-4 px-8 bg-gradient-to-r from-blue-500 to-gray-500 rounded transition"
                >
                  <BsFillCaretRightFill className="w-6 h-6 md:w-8 md:h-8" />
                  Watch Movies
                </a>
                <a
                  href="#"
                  className="flex items-center justify-center p-4 rounded font-serif font-extralight backdrop-blur-sm hover:bg-white/10 transition"
                >
                  <FaPlus className="w-6 h-6" />
                </a>
              </div>
            </div>
    
            {/* Image navigation */}
            <div className="absolute bottom-4 right-4 bg-opacity-70 rounded-xl p-2 flex items-center gap-2">
              <button
                className="text-blue-400 text-4xl font-bold px-2 hover:text-blue-600"
                onClick={prevImage}
              >
                ‹
              </button>
              <img
                src={currentImage.img}
                alt={currentImage.title}
                className="rounded-lg w-32 h-20 object-cover"
              />
              <button
                className="text-blue-400 text-4xl font-bold px-2 hover:text-blue-600"
                onClick={nextImage}
              >
                ›
              </button>
            </div>
          </div>
      <Action/>
      <Comedy/>
      <Romance/>
      <Thriller/>
      <Popular/>
      <Hindi/>
      <Telagu/>
      <Tamil/>
      <Malyalam/>
      <English/>
      <Kids/>
    </>
  );
};

export default Movies;
