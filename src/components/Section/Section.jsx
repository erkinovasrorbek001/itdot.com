import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

function AutoPlayMethods() {
 const data = [
    { img: "https://itdotcom.uz/data/uploads/module/slider//1/291x159/643be43ebd09a.png", id: 1 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//2/291x159/643be4431afd2.png", id: 2 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//4/291x159/643be44d00458.png", id: 3 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//5/291x159/643be84959f59.png", id: 4 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//6/291x159/643be851a8335.png", id: 5 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//8/291x159/643be88922f11.png", id: 6 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//9/291x159/643be8af4bc20.png", id: 7 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//10/291x159/643be8b790b8a.png", id: 8 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//11/291x159/643be9659902c.png", id: 9 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//7/291x159/643cdc09b2370.png", id: 10 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//26/291x159/643e98b24c7ec.png", id: 11 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//27/291x159/6446941f8d1eb.png", id: 12 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//25/291x159/6446a5517215f.png", id: 13 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//28/291x159/6540bfe7e22c6.png", id: 14 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//29/291x159/6540c486ef044.png", id: 15 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//30/291x159/65b75d08494b3.png", id: 16 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//42/291x159/6644a77314703.png", id: 17 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//41/291x159/6644a7a44df67.png", id: 18 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//40/291x159/6644a7e320d6e.png", id: 19 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//39/291x159/6644a806ed911.png", id: 20 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//38/291x159/6644a82bb5660.png", id: 21 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//36/291x159/6644a864b6781.png", id: 22 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//35/291x159/6644a881aaa8a.png", id: 23 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//34/291x159/6644a89b742a8.png", id: 24 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//33/291x159/6644a8b6a9fe7.png", id: 25 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//32/291x159/6644a8d5a8f82.png", id: 26 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//31/291x159/6644a8f514f65.png", id: 27 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//44/291x159/6644a90fa2b28.png", id: 28 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//43/291x159/6644a92d483ef.png", id: 29 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//45/291x159/6647b2b3bc8d2.png", id: 30 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//49/291x159/6844043753514.png", id: 31 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//50/291x159/6870da4d56b50.png", id: 32 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//51/291x159/68723ed637426.png", id: 33 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//52/291x159/68862edf55a91.png", id: 34 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//53/291x159/6898d07d9f46d.png", id: 35 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//53/291x159/6898d07d9f46d.png", id: 36 },
    { img: "https://itdotcom.uz/data/uploads/module/slider//53/291x159/6898d07d9f46d.png", id: 37 },
  ];

    const settings = {
  
      infinite: true,
      speed: 500,
      slidesToShow: 2,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 2500,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 5,
            slidesToScroll: 1,
            infinite: true,
           
          }
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 4,
            slidesToScroll: 1
          }
        },
        {
          breakpoint: 640,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1
          },
           breakpoint: 440,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1
          }
        }
      ]
    }

  return (
    <div className="w-full py-10 dark:bg-[#121212] bg-white">
      <div className="max-w-[1200px] mx-auto">
        <Slider {...settings}>
          {data.map((item) => (
            <div key={item.id} className="px-2">
              <img
                className="w-full h-[160px] object-contain mx-auto rounded-md dark:bg-[#362727] bg-[#182842] p-2 shadow-md"
                src={item.img}
                alt={`slide-${item.id}`}
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}

export default AutoPlayMethods;



 