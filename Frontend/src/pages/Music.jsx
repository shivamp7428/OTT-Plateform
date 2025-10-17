import React, { useState } from "react";
import { BsFillCaretRightFill } from 'react-icons/bs';
import { FaPlus } from "react-icons/fa6";
import { FaMusic } from "react-icons/fa";

const images1 = [
      {
    img: "https://i.ytimg.com/vi/7lVUmKJ1ibc/maxresdefault.jpg",
    title: "Maan Meri Jaan",
    description: "King’s most iconic romantic pop anthem that has taken over reels and hearts.",
  },
  {
    img: "https://i.pinimg.com/736x/81/2c/fa/812cfae2e2810c23dca16939af358352.jpg",
    title: "Heeriye",
    description: "Jasleen Royal and Arijit Singh create a soulful track capturing the feeling of love and longing.",
  },
  {
    img: "https://i.pinimg.com/736x/b9/26/ed/b926ed64a2ad708774c1458a8d8c944e.jpg",
    title: "Tum Hi Ho",
    description: "A heartfelt ballad from Aashiqui 2 sung by Arijit Singh, still echoing through hearts.",
  },
  {
    img: "https://wallpapercave.com/wp/wp8969912.jpg",
    title: "Shayad",
    description: "From the movie Love Aaj Kal, this love anthem is an emotional rollercoaster.",
  },
  {
    img: "https://akm-img-a-in.tosshub.com/indiatoday/images/story/202207/KESARIYA%2C_rANBIR-ALIA.jpg?VersionId=aGPq887Lb4IWX0zAtwAJK73FM1AaBerF&size=690:388",
    title: "Kesariya",
    description: "A romantic melody featuring Ranbir and Alia from the movie Brahmastra.",
  },
  {
    img: "https://www.cineblues.com/uploads/article/varun-dhawan-and-kriti-sanon-2-20221107161042115.jpg",
    title: "Apna Bana Le",
    description: "Soul-touching song from Bhediya, sung beautifully by Arijit Singh.",
  },
  {
    img: "https://m.timesofindia.com/photo/102714892/size-157267/102714892.jpg",
    title: "Chaleya",
    description: "Shah Rukh Khan’s hit romantic track from the movie Jawan, full of swag and feels.",
  },
  {
    img: "https://i.ytimg.com/vi/IbXZtuImtnw/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGH8gOSgeMA8=&rs=AOn4CLBcnt7q_D7k44Zp7KyH_kODVKYCXg",
    title: "Tum Se",
    description: "A romantic single that connects emotions deeply, from the movie Teri Baaton Mein Aisa Uljha Jiya.",
  },

];

const song = [
  { img: "https://i1.sndcdn.com/artworks-000103198097-i7cruu-t500x500.jpg", title: "Hindi Song" , link:"/Music/Hindi"},
  { img: "https://i.pinimg.com/originals/df/cc/9e/dfcc9e68978786c696a477f47bdefa59.jpg", title: "Bhojpuri Song" , link:"/Music/Bhojpuri"},
  { img: "https://mrwallpaper.com/images/hd/yo-yo-honey-singh-singer-songwriter-8ynmbdjil8mmlpjx.jpg", title: "Punjabi Song",link:"/Music/Punjabi" },
  { img: "https://i.pinimg.com/736x/05/69/2e/05692e4656f467e17d20d1d7ad029fd8.jpg", title: "Tamil Song",link:"/Music/Tamil" },
  { img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Singer_Kalpana.jpg/1200px-Singer_Kalpana.jpg", title: "Telugu Song",link:"/Music/Telagu" },
  { img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Vedan_at_his_concert.jpg/250px-Vedan_at_his_concert.jpg", title: "Malayalam Song",link:"/Music/Malayalam" },
  { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6hfZkEfxddE8kZobcTPqcYHAGinxBGtvBmQ&s", title: "Kannada Song",link:"/Music/Kanada" },
  { img: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Rohit_Raut.jpeg", title: "Marathi Song",link:"/Music/Marathi" },
  { img: "https://athenamusicacademy.in/wp-content/uploads/2021/02/arpita-0.jpeg", title: "Bengali Song" ,link:"/Music/Bengali"},
  { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPWm1sTwca3sZkYI1TOackZHDxA96e1XXZfg&s", title: "Gujarati Song",link:"/Music/Gujrati" },

  { img: "https://assets.telegraphindia.com/telegraph/2023/Sep/1694306583_olivia-rodrigo-1.jpg", title: "Hollywood Song" },
  { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToSTVkASnWKweT2g_CjlRRZhwk5AXPSJPj88w4C3U8IAy34WX20_tZwHUa3G4qME0fR6E&usqp=CAU", title: "Chinese Song",link:"/Music/Chinese" },
  { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvUNjXRJmJPNdyS4fAreCZP45nzYqfuZ9Z7A&s", title: "Korean Song" ,link:"/Music/Korean"},
  { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAn8C2kNiUnS3EWGw5NOt9SuFdyJNVGCB_1w&s", title: "Japanese Song",link:"/Music/Japanese" },
  { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDXmRJR8FNYjjmv6cJMU0-EbWhr_-cqn5onQ&s", title: "Spanish Song" ,link:"/Music/Spanish"},
  { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGZYNrfk6JwuWyKpNARmX8s3NNNfk2hYDrrQ&s", title: "Arabic Song",link:"/Music/Arabic" },
  { img: "https://media.istockphoto.com/id/666258850/photo/silhouette-of-guitar-player-on-stage.jpg?s=612x612&w=0&k=20&c=OQ7I_Ym-1qqR0bN5q60wDxosy0f0ck1cgCWONzm6Ar4=", title: "French Song" ,link:"/Music/French"},
  { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWC2jsFozsuz7z8O1nsYWXqiEJHDnNNLMmIg&s", title: "German Song",link:"/Music/German" },
  { img: "https://c8.alamy.com/comp/3A1W69Y/milan-italy-09th-mar-2025-the-italian-french-singer-songwriter-and-composer-riccardo-cocciante-performs-live-on-stage-at-teatro-degli-arcimboldi-during-the-ioriccardo-cocciante-tour-2025-3A1W69Y.jpg", title: "Italian Song",link:"/Music/Italian" },
  { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTllGdtNQIzxIHhRyZ8vSgNS6ip6Kt5IKsqgQ&s", title: "Russian Song" ,link:"/Music/Russian"},
];


const Music = () => {
    const [Index, setIndex] = useState(0);
    

     // Headers episode

    const prevImage2 = () => {
    if (Index > 0) {
      setIndex((prev) => prev - 1);
    }
  };

  const nextImage2 = () => {
    if (Index < images1.length - 1) {
      setIndex((prev) => prev + 1);
    }
  };

  const currentImage2 = images1[Index];
    return (
        <>
         {/* Hero Section with Video */}
              <div className="relative min-h-screen w-full bg-cover bg-center transition-all duration-500">
               <img
                  className="absolute md:pl-7 top-0 left-0 w-full h-full object-cover"
                  src={currentImage2.img}
                  alt={currentImage2.title}
           />
                <div className="absolute top-70 left-8 bg-opacity-70 text-white rounded-xl p-4 max-w-md">
                  <p className="text-blue-600 font-bold">ShivSubStar Special</p>
                  <h2 className="text-5xl font-bold">{currentImage2.title}</h2>
                  <p className="text-xl text-gray-300 font-bold mt-2">{currentImage2.description}</p>
                  <div className="flex gap-5 mt-20">
                    <a
                      href="#"
                      className="flex items-center justify-center gap-2 font-bold font-serif text-xl text-white p-4 px-8 bg-gradient-to-r from-blue-500 to-gray-500 rounded transition"
                    >
                      <BsFillCaretRightFill className="w-6 h-6 md:w-8 md:h-8" />
                     Listen Song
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
                    onClick={prevImage2}
                  >
                    ‹
                  </button>
                  <img
                    src={currentImage2.img}
                    alt={currentImage2.title}
                    className="rounded-lg w-32 h-20 object-cover"
                  />
                  <button
                    className="text-blue-400 text-4xl font-bold px-2 hover:text-blue-600"
                    onClick={nextImage2}
                  >
                    ›
                  </button>
                </div>
              </div>
        

    <div className="w-full min-h-screen bg-cover bg-center p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
        {song.map((item, index) => (
          <a href={item.link}>
            <div
            key={index}
            className="relative h-80 w-full rounded overflow-hidden"
          >
            <img
              src={
                item.img ||
                "https://via.placeholder.com/300x80.png?text=Industry+Image"
              }
              alt={item.title}
              className="h-full w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <FaMusic className="text-4xl mb-2 animate-pulse" />
              <h2 className="text-2xl font-bold text-center drop-shadow-md">
                {item.title}
              </h2>
            </div>
          </div>
          </a>
        ))}
      </div>
    </div>
     
    </>
    );
};

export default Music;