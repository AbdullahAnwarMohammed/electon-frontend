import React from 'react'
import Logo from "../../assets/footer-logo.png";
import Play from "../../assets/Footer/home-footer1.jpg";
import Apple from "../../assets/Footer/home-footer2.jpg";

import pay1 from "../../assets/Footer/pay-1.jpg";
import pay2 from "../../assets/Footer/pay-2.jpg";
import pay3 from "../../assets/Footer/pay-3.jpg";
import pay4 from "../../assets/Footer/pay-4.jpg";
import "./Footer.css";
const Footer = () => {
    return (
        <div className='section-footer'>
            <div className="container-fluid">
                <div className="app-footer">
                    <div className="top-footer">
                        <div className="item logos">
                            <img src={Logo} alt="" />
                            <p>
                                هناك العديد من الاختلافات لمقاطع لوريم إيبسوم المتوفرة، ولكن الغالبية ..
                            </p>
                            <div className="apps">
                                <h4>تحميل للتطبيق</h4>
                                <div className="links">
                                    <a href="#">
                                        <img src={Play} alt="" />
                                    </a>
                                    <a href="#">
                                        <img src={Apple} alt="" />
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="item link">
                            <h4>مساعدة في</h4>
                            <ul>
                                <li><a href="#">Contact us</a></li>
                                <li><a href="#">Terms & conditions</a></li>
                                <li><a href="#">Track your order</a></li>
                                <li><a href="#">Our guarantee</a></li>
                                <li><a href="#">Guide des tailles</a></li>
                            </ul>
                        </div>
                        <div className="item link">
                            <h4>معلومة</h4>
                            <ul>
                                <li><a href="#">About story</a></li>
                                <li><a href="#">Privacy policy</a></li>
                                <li><a href="#">Return policy</a></li>
                                <li><a href="#">Payment policy</a></li>
                                <li><a href="#">We our brand</a></li>
                            </ul>
                        </div>
                        <div className="item link" >
                            <h4>الفئة الأعلى</h4>
                            <ul>
                                <li><a href="#">Wireless headphone</a></li>
                                <li><a href="#">Bluetooth speakers</a></li>
                                <li><a href="#">Portable devices</a></li>
                                <li><a href="#">Monio live camera</a></li>
                            </ul>
                        </div>
                        <div className="item link" >
                            <h4>معلومات الاتصال</h4>
                            <ul>
                                <li><a href="#">Phone:+201012881643</a></li>
                                <li><a href="#">Email: info@domain.com</a></li>
                                <li>401 Broadway, 24th floor,
                                    orchard view, london, UK</li>
                            </ul>
                        </div>
                    </div>
                    <div className="bottom-footer">
                        <div className="logos">
                            <img src={pay1} width="70" alt="" />
                            <img src={pay2} width="70" alt="" />
                            <img src={pay3} width="70" alt="" />
                            <img src={pay4} width="70" alt="" />
                        </div>
                        <div className="newsletter">
                            <h4>اشترك في النشرة الإخبارية</h4>
                            <div className="inputs">
                                <input type="text" className='form-control form-control-lg' />
                                <button className='btn btn-warning'>يرسل</button>
                            </div>
                        </div>
                        <p>
                         © 2025 مدعوم بواسطة قالب spacingtech
                        </p>
                    </div>
                </div>


            </div>
        </div>
    )
}

export default Footer