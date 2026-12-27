import { useState } from "react"

const CategoryCard = ({ name, image, active, id, setCategory }) => {

  //--------------------------------------
  const handleCategory = () => {
    setCategory(name)
  }

  return (
    <div onClick={()=>handleCategory()} className="cursor-pointer z-5 shrink-0 max-md:w-40 transition-all duration-500 relative flex" >
      <img 
        className={`transition-all duration-300 h-100 max-md:h-80 max-md:w-full`} 
        src={image}
        alt="categoria" 
      />
    </div>
  )
}

export default CategoryCard
