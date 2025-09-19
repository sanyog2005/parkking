import React, { useContext, useState } from 'react'

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./ProductDisplay.css"
import star_icon from "../../assets/star_icon.png"
import star_dull_icon from "../../assets/star_dull_icon.png";
import { ShopContext } from '../../Context/ShopContext';
import { data } from 'react-router-dom';
const ProductDisplay = (props) => {
  const { product } = props;
  const [Price,setPrice]=useState(0);
  
  const {addTocart} = useContext(ShopContext);
  const [park,getPark]=useState(0);
    const [selectedDate, setSelectedDate] = useState(null);
  return (
    <div className='productdisplay'>
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          <img src={product.image} alt="" height="150px" />
          <img src={product.image} alt="" height="150px" />
          <img src={product.image} alt="" height="150px" />
        </div>
        <div className='productdisplay-img'>
          <img className='productdisplay-main-img' src={product.image} alt="" height="300px" />
        </div>
      </div>
      <div className="productdisplay-right">
<h1>{product.name}</h1>
<div className="productdisplay-right-star">
  <img src={star_icon} alt="" height="20px" />
  <img src={star_icon} alt="" height="20px" />
  <img src={star_icon} alt="" height="20px" />
  <img src={star_icon} alt="" height="20px" />
  <img src={star_dull_icon} alt="" height="20px" />
  <p>(130)</p>
</div>
<div className="productdisplay-right-prices">

  <div className="productdisplay-right-price-new">
    ${product.new_price}
    <br />
  </div>
    <div className="productdisplay-right-price-old">
    Remainig Slots : 20
  </div>
  </div>
  <div className="productdisplay-right-description">
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos, eaque. Amet reiciendis minus modi eum soluta hic autem, rem corrupti quibusdam? Quam omnis saepe et expedita ratione, quasi unde repudiandae.
  </div>
  <div className='productdisplay-right-size'>
    <h1>Select Booking Time</h1>
   <div>
      
      <DatePicker
        selected={selectedDate}
        onChange={(date) => setSelectedDate(date)}
        showTimeSelect
        dateFormat="Pp" // Displays date and time
      />
      {selectedDate && <p>Time Selected: {selectedDate.toString()}</p>}
    </div>

    <div className="productdisplay-right-sizes">
      <input type="number" onChange={(e)=>getPark(e.target.value)} value={park} />
      <br />
      <hr />
      <h3 >Min booking hours:{park}</h3>

    </div>
  </div>
  <button onClick={()=>{addTocart(product.id)}}>ADD TO CART:{Price}</button>
  <div className="productdisplay-right-category">
    <span>Location:<a href='https://www.bing.com/maps?&ty=18&q=vips%20college&ss=ypid.YN4070x12062669048795586543&mb=28.727522~77.129989~28.715384~77.152133&description=AU%20Block%20%28Outer%20Ring%20Road%29%2C%20Pitam%20Pura%2C%20Delhi%20110088%C2%B7College%2Funiversity&cardbg=%2388979C&dt=1756222200000&tt=Vivekananda%20Institute%20of%20Professional%20Studies&tsts0=%2526ty%253D18%2526q%253Dvips%252520college%2526ss%253Dypid.YN4070x12062669048795586543%2526mb%253D28.727522~77.129989~28.715384~77.152133%2526description%253DAU%252520Block%252520%252528Outer%252520Ring%252520Road%252529%25252C%252520Pitam%252520Pura%25252C%252520Delhi%252520110088%2525C2%2525B7College%25252Funiversity%2526cardbg%253D%25252388979C%2526dt%253D1756222200000&tstt0=Vivekananda%20Institute%20of%20Professional%20Studies&cp=28.721453~77.135739&lvl=16&pi=0&ftst=0&ftics=False&v=2&sV=2&form=S00027'>(Click)</a></span>
  </div>
  <div className="productdisplay-right-category">
        <span>Timming : 8AM to 4 PM</span><br /><br />
    <span>Facilities:<span>CCTV,GATED PARKING </span><br></br>
    <span>Extra Charger Per hour : $10</span>
    </span>
    <br />

  </div>
</div>
      </div>
    
  )
}

export default ProductDisplay