import React, {  useState } from "react";
import { BsFillCaretRightFill } from 'react-icons/bs';
import { FaPlus } from "react-icons/fa6";
import Blockbuster from './Sparks/Blockbuster'
import Current from './Sparks/Current'
import Freselly from './Sparks/Freselly'
import Lol from './Sparks/Lol'
import Game from './Sparks/Game'
import Treanding from './Sparks/Treanding'



const images = [
  {
    img: "https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/6747/1747410176747-i",
    title: "Find The Farzi",
    description: "Gear up for the ultimate adventure! Season 20 of Roadies brings unexpected twists, fierce rivalries, and raw emotions like never before.",
  },
  {
    img: "https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/2417/1749204652417-i",
    title: "EE Sala? Jee Haan",
    description: "Dive into the glamorous chaos of Jalsha Parivaar with spicy gossip, candid moments, and exclusive behind-the-scenes drama!",
  },
  {
    img: "https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/4319/1743498884319-i",
    title: "Hafta Vasooli",
    description: "Prepare to scream! This heart-pounding horror story grips you with chilling suspense and spine-tingling surprises.",
  },
  {
    img: "https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/6775/1747925436775-i",
    title: "Truth Or Trouble ",
    description: "Step into the battleground where power meets vengeance. Grand Weapon returns with action, drama, and a deadly secret.",
  },
  {
    img: "https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/9416/1739394169416-i",
    title: "Game Of Greed",
    description: "Laugh out loud with the most hilarious clips that bring smiles, surprises, and emoji-worthy moments!",
  },
  {
    img: "https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/7719/1734420637719-i",
    title: "Bigg Boss OTT",
    description: "A romantic mystery unfolds over one fateful night. Passion, secrets, and unexpected turns await.",
  },
  {
    img: "https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/8908/1742553028908-i",
    title: "Engaged",
    description: "Follow Bittu, a clever 10-year-old prankster whose wild imagination and quick thinking keep everyone on their toes!",
  },
  {
   img: "https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/8640/1737622978640-i",
    title: "Bigg Boss",
    description: "In a dark, gothic world, a cursed romance unfolds between a young woman and a mysterious creature from the shadows.",
  }
];

const Spark = () => {
   const [currentIndex, setCurrentIndex] = useState(0);
      const prevImage = () => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      };
    
      const nextImage = () => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      };
    
      const currentImage = images[currentIndex];
  return (
    <div>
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
    <Treanding/>
    <Lol/>
     <Blockbuster/>
     <Current/>
     <Game/>
     <Freselly/>
     
      
    </div>
  )
}

export default Spark
