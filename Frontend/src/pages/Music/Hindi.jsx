import React, { useState } from "react";
import { FaCaretRight, FaHeadphones } from "react-icons/fa";
import Navbar2 from "./Navbar2";
import Trending from "./Trending";
import Famous from "./famous";

const images = [
    {
        img: "https://media.assettype.com/deccanherald/import/sites/dh/files/articleimages/2021/11/12/download-2021-05-06t161334934-982994-1620297758-1049917-1636716655.png?w=1200&h=675&auto=format%2Ccompress&fit=max&enlarge=true",
        title: "Arijit Singh",
        link:""
    },
    {
        img: "https://s1.ticketm.net/dam/a/ab0/e4c8a8b0-65a3-464a-8e3b-dc0696c32ab0_RETINA_PORTRAIT_3_2.jpg",
        title: "Jubin Nautiyal",
        link:""
    },
    {
        img: "https://akm-img-a-in.tosshub.com/indiatoday/images/story/201408/honey-singh-story%2Bmos_650_073014054805_080514075445.jpg",
        title: "Honey Singh",
        link:""
    },
    {
        img: "https://images.ctfassets.net/opz1rk40r4ou/6XxXE6yCNwylMPjo15rXa2/45eba48207fa88fdacf8ca056e3f6538/Badshah_feat__Aastha_Gill_and_Rico_perform_during_Late_Nights_at_Expo_at_Jubilee_Stage_m8465.jpg?w=2000&q=90&fm=jpg",
        title: "Badshah",
        link:""
    },
    {
        img: "https://www.auditionform.in/wp-content/uploads/2017/01/Sonu-Nigam.jpg",
        title: "Sonu Nigam",
        link:""
    },
    {
        img: "https://www.bollywoodhungama.com/wp-content/uploads/2022/06/10-of-KK%E2%80%99s-best-songs-that-will-remain-as-evergreen-memories-of-the-singer-1.jpg",
        title: "Krishna Kumar",
        link:""
    },
    
    {
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2qjeX5l7rttVhq6GkvHdWlXpvde6Bht3J3rB43hgqzgy_oBLFl2EqrGdcV6zNqRdEHPM&usqp=CAU",
        title: "Shreya Ghosal",
        link:""
    },
    {
        img: "https://www.india-forums.com/bollywood/images/uploads/62E_nk1.jpg",
        title: "Neha Kakkar",
        link:""
    },
    {
        img: "https://www.auditionform.in/wp-content/uploads/2017/01/Lata-Mangeshkar.jpg",
        title: "Lata Mangeskar",
        link:""
    },
    {
        img: "https://static.sociofyme.com/thumb/imgsize-827596,msid-111152764,width-768,height-1280,resizemode-6,webp-1/111152764.jpg",
        title: "Diljit Singh",
        link:""
    },
    {
        img: "https://akm-img-a-in.tosshub.com/indiatoday/images/story/201905/kumar_sanu.png?size=690:388",
        title: "Kumar Sanu",
        link:""
    },
    {
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmu5BSZttra2oeh6LCYUJrEe1NnniBm53IyqU-xdQHpMSIqonoWgswryhDc_IL5ojMzgw&usqp=CAU",
        title: "AR Rahman",
        link:""
    },
    {
        img: "https://rollingstoneindia.com/wp-content/uploads/2024/03/Vishal-Mishra-live-scaled.jpg",
        title: "Vishal Mishra",
        link:""
    },
    {
        img: "https://media.assettype.com/freepressjournal/2024-02/cf70495e-d19e-4431-9595-00eb8e6ef09f/Untitled_design___2024_02_01T103728_632.jpg?width=1200",
        title: "Aatif Aslam",
        link:""
    },
    
 
    
];
const img = [
    {
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYB8-xu7uCwIRWYc_JDk_eaE5Qdj8wLhR1Yw&s",
        title: "Lut Gaye",
        Num:1,
        link:""
    },
    {
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs2Cxd-9cwjJKyJlyUzEiiOwp7uhlffqTUtg&s",
        title: "Mann Jogiya",
        Num:2,
        link:""
    },
    {
        img: "https://i.pinimg.com/736x/98/1f/22/981f2269bdd6eeac5d89056496080f51.jpg",
        title: "Kesariya",
        Num:3,
        link:""
    },
    {
        img: "https://tse1.mm.bing.net/th?id=OIP.L4lZAHowhVu4E5opt3iCowHaHa&pid=Api&P=0&h=180",
        title: "Dil Galti kar Baitha",
        Num:4,
        link:""
    },
    {
        img: "https://tse3.mm.bing.net/th?id=OIP.YgeQXKj-E38JcFqO56qCYgHaHa&pid=Api&P=0&h=180",
        title: "Lehenga",
        Num:5,
        link:""
    },
    {
        img: "https://tse1.mm.bing.net/th?id=OIP.970quhddvnJUWGB3DQilywHaHa&pid=Api&P=0&h=180",
        title: "Millionaire",
        Num:6,
        link:""
    },
    {
        img: "https://tse1.mm.bing.net/th?id=OIP.eGSLC0MQnGkSFUavhxq-RwHaHa&pid=Api&P=0&h=180",
        title: "Tum Kya Mile",
        Num:7,
        link:""
    },
    {
        img: "https://www.india-forums.com/bollywood/images/uploads/62E_nk1.jpg",
        title: "Mile Ho Tum Humko",
        Num:8,
        link:""
    },
    {
        img: "https://i.pinimg.com/564x/c3/b2/ef/c3b2efa61225810f2e5e7fa0a938f42f.jpg",
        title: "Agar Tum Sath Ho",
        Num:9,
        link:""
    },
    {
        img: "https://tse1.mm.bing.net/th?id=OIP.wYrjvAB-WE-aMowKglv86QAAAA&pid=Api&P=0&h=180",
        title: "Nazar Ke Samne",
        Num:10,
        link:""
    },
   
];
const Hindi = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const imagesPerPage1 = 7;

    const prevImage = () => {
        setCurrentIndex((prev) => Math.max(0, prev - 2));
    };

    const nextImage = () => {
        const maxIndex = images.length - imagesPerPage1;
        setCurrentIndex((prev) => Math.min(maxIndex, prev + 2));
    };

    const showPrevButton = currentIndex > 0;
    const displayedImages = images.slice(currentIndex, currentIndex + imagesPerPage1);
    

  return (
    <>
    <div>
        <Navbar2/>
    </div>
    <div className="mt-20">
        <Trending/>
    </div>
        <div className="relative  w-full transition-all duration-500 ">
              <h1 className="p-8 pl-0 pb-2 text-2xl font-bold" >Top Singer</h1>
                <div className="relative flex   w-full  transition-all duration-500">
                  
                    {showPrevButton && (    
                        <button
                            className="text-blue-400  text-4xl font-bold px-2 hover:text-blue-600"
                            onClick={prevImage}
                        >
                            ‹
                        </button>
                    )}  

                    {displayedImages.map((image, index) => (
                       <a href={image.link}>
                         <div key={index} className="flex flex-col items-center hover:bg-[rgb(62,54,54)] rounded-xl group cursor-pointerp-1 ">
                           <div className="relative text-white overflow-hidden rounded-xl">
                             <img
                                src={image.img}
                                alt={image.title}
                                className="w-52 h-52 object-cover shadow-md rounded-full p-2"
                             />
                              <h1 className="w-12 h-12 flex items-center justify-center text-black absolute bottom-5 right-5 bg-green-600 rounded-full text-xl opacity-0 translate-y-3 translate-x-3 transition-all duration-[500ms] ease-out group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-3" >
                                   <FaCaretRight className="w-8 h-8"/>
                             </h1>
                           </div>
                           <p className="text-white text-sm mt-2">{image.title}</p>
                        </div>
                          
                       </a>
                    ))}
                    <button
                        className="text-blue-400 text-4xl font-bold px-2 hover:text-blue-600"
                        onClick={nextImage}
                    >
                        ›
                    </button>
                </div>
        </div>
        <div>
             <Famous/>
        </div>
    <div className="w-full min-h-screen bg-cover bg-center p-6">
        <p  className="p-8 pl-0 pb-2 text-2xl font-bold">Top 10 Song</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
          {img.map((item, index) => (
            <a href={item.link} key={index}>
            <div className="relative h-80 w-full rounded overflow-hidden">
            <p className="absolute top-0 left-0 z-10 text-white text-lg font-semibold bg-black/50 px-2 py-1 rounded">
            {item.Num}
          </p>

          
          <img
            src={
              item.img ||
              "https://via.placeholder.com/300x80.png?text=Industry+Image"
            }
            alt={item.title}
            className="h-full w-full object-cover opacity-25"
          />

        
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
            <FaHeadphones className="text-6xl mb-2 animate-pulse" />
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
  )
}

export default Hindi
