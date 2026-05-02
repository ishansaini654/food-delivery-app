import "./Navbar.css";
import { assets } from '../../assets/assets';
import React, { useContext, useState } from 'react';
import { Link, useNavigate } from "react-router-dom" ;
import { StoreContext } from "../../context/StoreContext";
import { useEffect } from "react";

const Navbar = ({setShowLogin}) => {
    const [menu,setmenu]=useState("home");
    const {getTotalCartAmount,token,setToken} =useContext(StoreContext);

    const Navigate = useNavigate();

    const logout = () =>{
      localStorage.removeItem("token");
      setToken("");
      Navigate("/")
    }

    
  return (
    <div className="navbar">
      <Link to="/"><img src={assets.logo} alt="" className="logo" /></Link>
      <ul className="navbar-menu">
        <Link to="/" onClick={()=>setmenu("home")} className={menu==="home" ? "active":""}>Home</Link>
        <a href="#explore-menu" onClick={()=>setmenu("menu")} className={menu==="menu" ? "active":""}>Menu</a>
        <a href="#app-download" onClick={()=>setmenu("mobile-app")} className={menu==="mobile-app" ? "active":""}>Mobile-App</a>
        <a href="#footer" onClick={()=>setmenu("contact us")} className={menu==="contact us" ? "active":""}>Contact Us</a>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon">
            <Link to="/cart"><img src={assets.basket_icon} alt="" /></Link>
            <div className={getTotalCartAmount()===0?"":"dot"}></div>
        </div>
        {
          (!token)?<button onClick={()=>setShowLogin(true)}>Sign In</button>:
          <div className="navbar-profile">
            <img src={assets.profile_icon} alt="" />
            <ul className="navbar-profile-dropdown">
              <li onClick={() => window.location.href = "http://localhost:5173/orders"}><img src={assets.bag_icon} alt="" />Orders</li>
              <hr/>
              <li onClick={logout}><img src={assets.logout_icon} alt="" />Logout</li>
            </ul>
          </div>
        }
        
      </div>
    </div>
  )
}
export default Navbar;
