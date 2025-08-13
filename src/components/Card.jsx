import React, { useState } from 'react';
import "./Card.css";
import { FaArrowRight } from "react-icons/fa";

const Card = () => {
 
   const [val, setVal] = useState(true)

   const btnHandler = ()=>{
    setVal(!val)
   }

  return (
    <div>
      <div className="wrapper">
        <div className="card">

        {val === true ? (
            <img
            className="img1 "
            src="https://i0.wp.com/picjumbo.com/wp-content/uploads/magical-spring-forest-scenery-during-morning-breeze-free-photo.jpg?w=600&quality=80"
            alt="Image 1"
          />
        ) : (
            <img
              className="img1 "
              src="https://cdn.pixabay.com/photo/2014/02/27/16/10/flowers-276014_640.jpg"
              alt="Image 2"
            />
        )}

          {/* Icon button to toggle between the two images */}
          <span className="icon" onClick={btnHandler}>
            <FaArrowRight className="arrow" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Card;
