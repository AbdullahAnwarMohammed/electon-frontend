import React, { useState } from 'react'
import { IoLocationOutline } from "react-icons/io5";
import { MdGpsFixed } from "react-icons/md";
import { FaSignInAlt } from "react-icons/fa";
import { MdFavoriteBorder } from "react-icons/md";
import { CiShoppingCart } from "react-icons/ci";
import { CiSearch } from "react-icons/ci";
import { AiOutlineMenu } from "react-icons/ai";
import { IoMdCloseCircle } from "react-icons/io";

import Logo from "../../assets/logo-1.webp";

import "./Header.css";
const Header = () => {
    const [isActiveDropdown, setIsActiveDropdown] = useState(false);
    function activeDropdownMobile() {
        setIsActiveDropdown(!isActiveDropdown)
    }
    return (
        <>
            <div className='header'>
                <div className="top-header">
                    <div className="container">
                        <div className="app-top-header">
                            <div className='left'>
                                <small>هل تحتاج إلى مساعدة؟ اتصل بنا:</small>
                                <small>+201012881643</small>
                            </div>
                            <div className='right'>
                                <div>
                                    <IoLocationOutline />
                                    <small>متجرنا</small>
                                </div>
                                <div>
                                    <MdGpsFixed />
                                    <small>تتبع طلبك</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bottom-header">
                    <div className="container">
                        <div className="app-bottom-header">
                            <div className="logo">
                                <img src={Logo} alt="" />
                            </div>
                            <div className="search">
                                <input type="text" placeholder='البحث أو المنتج' className='form-control' />
                                <button className='btn btn-warning text-white'><CiSearch /></button>
                            </div>
                            <div className="icons hide-in-mobile">
                                <a href="#"><FaSignInAlt /> تسجيل الدخول</a>
                                <a href="#"><MdFavoriteBorder /> <span className='badge bg-warning'>0</span> قائمة الرغبات</a>
                                <a href="#"><CiShoppingCart />  <span className='badge bg-warning'>0</span> عربة</a>
                            </div>
                            <div className={`dropdown-menu-mobile ${isActiveDropdown ? 'active' : ''}`} onClick={activeDropdownMobile}>
                               {isActiveDropdown ?   <IoMdCloseCircle /> : <AiOutlineMenu />}
                            </div>
                            <div className={`dropdown-menu-mobile-content ${isActiveDropdown ? 'active' : ''}`}>
                                WELCOME
                            </div>
                            <div className="cart cart-in-mobile show-in-mobile">
                                <a href="#"><CiShoppingCart /> <span className='badge bg-danger'>0</span></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header