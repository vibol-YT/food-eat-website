import React, { useEffect } from "react";
import { FaCartArrowDown } from "react-icons/fa";
import image1 from "../../assets/3.png";
import image2 from "../../assets/4.png";
import image3 from "../../assets/5.png";
import AOS from "aos";
import 'aos/dist/aos.css'


const FoodData = [
  {
    id: 1,
    image: image1,
    rating: "⭐⭐⭐⭐⭐",
    price: "$10.99",
    name: "Food Name",
    desc: ' This is a sample food description. This is a sample food description.',
  },
  {
    id: 2,
    image: image2,
    rating: "⭐⭐⭐⭐⭐",
    price: "$12.99",
    name: "Food Name",
    desc: ' This is a description of the food. This is a description of the food.',
  },
  {
    id: 3,
    image: image3,
    rating: "⭐⭐⭐⭐⭐",
    price: "$15.99",
    name: "Food Name",
    desc: ' This is a long description of the food. It is a long description of the food.',
  },
];
const TopList = () => {
  useEffect (()=> {
    AOS.init({duration:2000})
  })
  return (
    <div className="container py-14" id="menu">
      {/* Header section */}
      <div className="text-center">
        <h1 className="text-4xl font-semibold">Top List</h1>
        <p>Our top list</p>
      </div>
      {/* card section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10" data-aos="fade-up" >
        {FoodData.map((item) => (
          <div key={item.id}
            className="flex flex-col items-center gap-3 bg-white p-4 rounded-lg shadow-md hover:shadow-2xl hover:scale-110 transition-all duration-200"> <img
              src={item.image}
              alt={item.name}
              className="w-60 h-60 md:w-[300px] object-cover rounded-full" />
            
            <div className="space-y-2 px-10 py-4">
              <p className="text-lg font-semibold">{item.name}</p>
              <p className="">{item.rating}</p>
                <p>{item.desc}</p>
              <div className="flex items-center justify-between md:justify-start gap-10">
                <p className="text-2xl font-bold">{item.price}</p>
                <FaCartArrowDown className="text-3xl font-bold text-primary cursor-pointer" />
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopList;
