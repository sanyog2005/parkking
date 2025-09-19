import React from 'react'
import "./BredCrums.css";
import arrow_icon from "../../assets/arrow_icon.png"
const Bredcrums = (props) => {
const {product} = props;
  return (
    <div className='bredcrums'>
Home <img src={arrow_icon} alt="" height="10px"/> Book-Parkking <img src={arrow_icon} alt="" height="10px" />{product.name} <img src={arrow_icon} alt="" height="10px" /> {product.name} 
    </div>
  )
}

export default Bredcrums