import React from 'react'
import "./Footer.css"
import logo from "../../assets/logof.svg"
import instagram_icon from "../../assets/instagram.png"
import facebook_icon from "../../assets/facebook.png"
import whatsapp_icon from "../../assets/whatsapp.png"
const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-logo">
            <img src={logo} alt="" height="40px" />
            <p>Park-king</p>
        </div>
        <ul className='footer-links'>
<li>About</li>
<li>ParkKIng</li>
<li>Booking</li>
<li>Company</li>
<li>Contact</li>
        </ul>
        <div className='footer-social-icon'>
<div className="footer-icon-container">
<img src={instagram_icon} alt="" height="30px" />
</div>
<div className="footer-icon-container">
<img src={facebook_icon} alt="" height="30px"  />
</div>
<div className="footer-icon-container">
<img src={whatsapp_icon} alt=""  height="30px" />
</div>
        </div>
        <div className="footer-copyright">
            <hr/>
            <p>Copyright @ 2025 - parkking</p>
        </div>
    </div>
  )
}

export default Footer