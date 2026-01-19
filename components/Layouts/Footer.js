import React, { Component } from 'react';
import Link from 'next/link';

class Footer extends Component {
    render() {
        return (
            <footer className="footer-area bg-fffcf4">
                <div className="container footer-1">
                    <div className="row">
                        <div className="col-lg-4 col-sm-6">
                            <div className="single-footer-widget">
                                <div className="logo">
                                    <Link href="/">
                                        <a>
                                            <img src='\images\Ali-Behair---149---64.png' alt="logo" />
                                        </a>
                                    </Link>
                                </div>
        
                                <ul className="contact-info">
                                   
                                    <li>
                                        <Link href="tel:02-547-6380">
                                            <a>02-547-6380</a>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="mailto:ali.behar.cpa @gmail.com">
                                            <a>ali.behar.cpa @gmail.com</a>
                                        </Link>
                                    </li>
                                    <li>
                                        <a target="_blank" href="http://www.mass-dev.com">
                                            www.mass-dev.com
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="col-lg-2 col-sm-6">
                            <div className="single-footer-widget pl-3">
                                <h3>الصفحات </h3>
        
                                <ul className="list">
                                    <li>
                                        <Link href="#home">
                                            <a>الصفحة الرئيسية</a>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#features">
                                            <a>خدمات</a>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#about">
                                            <a>ما يميزنا</a>
                                        </Link>
                                    </li>
                                    {/* <li>
                                        <Link href="#">
                                            <a>Pricing</a>
                                        </Link>
                                    </li> */}
                                    
                                </ul>
                            </div>
                        </div>

                        <div className="col-lg-3 col-sm-6">
                            <div className="single-footer-widget pl-5">
                                <h2></h2>
        
                                <ul className="list">
                                    <br></br>
                                    <li>
                                        <Link href="">
                                            <a>                                       
</a>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#contact">
                                            <a>اتصل بنا</a>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#blog">
                                            <a>مقالات</a>
                                        </Link>
                                    </li>
                                    {/* <li>
                                        <Link href="#">
                                            <a>Terms & Conditions</a>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#">
                                            <a>Testimonials</a>
                                        </Link>
                                    </li> */}
                                </ul>
                            </div>
                        </div>

                        {/* <div className="col-lg-3 col-sm-6">
                            <div className="single-footer-widget">
                                <h3>My Account</h3>

                                <ul className="list">
                                    <li>
                                        <Link href="#">
                                            <a>Managed Account</a>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#">
                                            <a>Create Account</a>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#">
                                            <a>Download Software</a>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#">
                                            <a>Support Center</a>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#">
                                            <a>Account Security</a>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div> */}
                    </div>
                </div>

                <div className="copyright-area">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-lg-7 col-md-7 ">
                                <p><i className="far fa-copyright"></i> <a  target="_blank"  href="http://www.mass-dev.com"> 2021 massDev</a> <br></br>.All Rights Reserved</p>
                            </div>

                            <div className="col-lg-5 col-md-5">
                                <ul>
                                    <li>
                                        <Link href="https://www.facebook.com/Ali.Behar.CPA">
                                            <a target="_blank"><i className="fab fa-facebook-f"></i></a>
                                        </Link>
                                    </li>
                                    {/* <li>
                                        <Link href="#">
                                            <a target="_blank"><i className="fab fa-twitter"></i></a>
                                        </Link>
                                    </li> */}
                                    <li>
                                        <Link href="https://www.linkedin.com/in/ali-behar-7575928b/?originalSubdomain=il">
                                            <a target="_blank"><i className="fab fa-linkedin"></i></a>
                                        </Link>
                                    </li>
                                    {/* <li>
                                        <Link href="#">
                                            <a target="_blank"><i className="fab fa-linkedin-in"></i></a>
                                        </Link>
                                    </li> */}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* <div className="map2">
                    <img src='/images/map2.png' alt="map" />
                </div> */}

               
            </footer>
        );
    }
}

export default Footer;
