import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import CategoryCard from "./categoryCard";
import CategoryCardAseo from '../assets/images/CategoryCards/categoryCardAseo.png';
import CategoryCardBebidas from '../assets/images/CategoryCards/categoryCardBebidas.png';
import CategoryCardConfituras from '../assets/images/CategoryCards/categoryCardConfituras.png';
import CategoryCardMicelaneas from '../assets/images/CategoryCards/categoryCardMicelaneas.png';

//-------------------------- Import Swiper core and required modules
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';

import { EffectCoverflow, Navigation } from 'swiper/modules';

//--------------------Categorias
const Categorysection = ({ setCategory, category }) => {
  const categoriesArray = [
    { id: 0, name: 'aseo', image: CategoryCardAseo },
    { id: 1, name: 'bebidas', image: CategoryCardBebidas },
    { id: 2, name: 'confituras', image: CategoryCardConfituras },
    { id: 3, name: 'micelaneas', image: CategoryCardMicelaneas },
  ];


  //-------------------Logica para detectar el index
  const [activeIndex, setActiveIndex] = useState(0);

  const handleSlideChange = (swiper) => {
    setActiveIndex(swiper.activeIndex);
    console.log("Active slide index:", swiper.activeIndex);
  };

  //----------------------responsive para las tarjetas

  const[width,setWidth]=useState()

  useEffect(()=>{
    setWidth(window.innerWidth)
  },[window.innerWidth])

  //------------------------handle category from the button

  const[categoryFromHighlight, setCategoryFromHighlight]=useState('todo')

  useEffect(()=>{
    if(activeIndex == 0){
      setCategoryFromHighlight('aseo')
    }else if(activeIndex == 1){
      setCategoryFromHighlight('bebidas')
    }else if(activeIndex == 2){
      setCategoryFromHighlight('confituras')
    }else if(activeIndex == 3){
      setCategoryFromHighlight('micelaneas')
    }
  },[activeIndex])

  const handleCategoryFromButton = () =>{
    setCategory(categoryFromHighlight)
  }

  return (
    <div className="bg-gray-200 h-120 max-md:h-80 w-full flex flex-col justify-center items-center relative">
      <button onClick={()=>handleCategoryFromButton()} className="bg-linear-to-r from-[#5289e7] to-[#65f8d8] hover:from-[#65f8d8] hover:to-[#5289e7] text-white py-3 rounded-xl font-medium shadow-md flex justify-center items-center transition duration-500 active:scale-95 cursor-pointer h-12.5 w-80">
        <h3 className="text-2xl" >
          {categoryFromHighlight}
        </h3>
      </button>
      <Swiper
        className="mySwiper w-4/5 h-96 border-2 border-amber-300 z-50"
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={width >= 400 ? 3 : 2} //en dispositivos moviles tiene que ser 2 normalmente en 3
        spaceBetween={10}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: false, 
        }}
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        }}
        modules={[EffectCoverflow, Navigation]}
        className="mySwiper w-4/5"
        onSlideChange={handleSlideChange}
        initialSlide={0} 
      >
        {categoriesArray.map((category) => (
          <SwiperSlide key={category.id} className="category-swiper-slide z-100"> 
            <CategoryCard
              setCategory={setCategory}
              name={category.name}
              image={category.image}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="swiper-button-prev absolute left-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer">
      </div>
      <div className="swiper-button-next absolute right-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer">
      </div>

    </div>
  );
};

export default Categorysection;