import React from "react";
import './FooterSectionCom.css';
import footerlogo1 from '../../../src/assets/Images/footerlogo1.webp';

const FooterSectionCom = () => {
    return (
        <div className="FooterSection-Area">
            <div className="container">
                <div className="row">
                    <div className="col-12 col-sm-12 col-md-12">
                        <div className="FooterArea-top">
                            <div className="Footer-img d-flex justify-content-center aligns-items-center">
                                <a href="#" alt="/" ><img src={footerlogo1}></img></a>
                            </div>
                            <div className="Footer-address d-flex justify-content-center aligns-items-center">
                                <span><i className="fa fa-map-marker"></i>1st Floor New World Tower Miami</span>
                                <span><i className="fa fa-envelope"></i>admin@power-boosts.com</span>
                                <span><i className="fa fa-phone"></i>(801) 2345 - 6789</span>
                            </div>
                            <div className="Footer-underline">
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row FooterArea-middle">
                    <div className="col-12 col-sm-12 col-md-2 text-center text-md-start">
                        <div className="FooterArea-about">
                            <h3>OUR SCHOOL</h3>
                            <ul>
                                <li>
                                    <a href="" alt="/">About Us</a>
                                </li>
                                <li>
                                    <a href="" alt="/">Blog</a>
                                </li>
                                <li>
                                    <a href="" alt="/">Contact</a>
                                </li>
                                <li>
                                    <a href="" alt="/">Become a Teacher</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-12 col-sm-12 col-md-2 text-center text-md-start">
                        <div className="FooterArea-link">
                            <h3>LINKS</h3>
                            <ul>
                                <li>
                                    <a href="" alt="/">Courses</a>
                                </li>
                                <li>
                                    <a href="" alt="/">Events</a>
                                </li>
                                <li>
                                    <a href="" alt="/">Gallery</a>
                                </li>
                                <li>
                                    <a href="" alt="/">FAQs</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-12 col-sm-12 col-md-2 text-center text-md-start">
                        <div className="FooterArea-support">
                            <h3>SUPPORTS</h3>
                            <ul>
                                <li>
                                    <a href="" alt="/">Documentation</a>
                                </li>
                                <li>
                                    <a href="" alt="/">Forums</a>
                                </li>
                                <li>
                                    <a href="" alt="/">Language Packs</a>
                                </li>
                                <li>
                                    <a href="" alt="/">Release Status</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-12 col-sm-12 col-md-6">
                        <div className="FooterArea-email">
                            <div>
                                <p>Subscribe now and receive weekly newsletter with educational materials, new 
                                    courses, interesting posts, popular books and much more!
                                </p>
                            </div>
                            <div className="footer-input-email" >
                                <form action="#">
                                    <input className="email-input" type="email" id="youremail" name="email" placeholder="Your email here*"></input>
                                    <button type="submit"><i class="fa fa-send"></i></button>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div className="Footer-underline-bottom">
                    </div>
                </div>
                <div className="row FooterArea-bottom">
                    <div className="col-12 col-sm-12 col-md-6 text-center text-md-start">
                        <div className="FooterArea-bottom-copyright">
                            <span>© 2021 Power-Boosts. All rights reserved</span>
                        </div>
                    </div>
                    <div className="col-12 col-sm-12 col-md-6 text-center text-md-end">
                        <div className="FooterArea-bottom-sociallinks">
                            <a href="#"><i class="fa fa-facebook"></i></a>
                            <a href="#"><i class="fa fa-google-plus"></i></a>
                            <a href="#"><i class="fa fa-twitter"></i></a>
                            <a href="#"><i class="fa fa-pinterest-p"></i></a>
                            <a href="#"><i class="fa fa-instagram"></i></a>      
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FooterSectionCom;