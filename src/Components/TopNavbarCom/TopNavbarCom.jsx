
import './TopNavbarCom.css';
import 'font-awesome/css/font-awesome.min.css';

import React, { useState } from "react";


const TopNavbar = () => {
     const [showLogin, setShowLogin] = useState(false);
     const [showSignup, setShowSignup] = useState(false);

    return (
        <div className="TopNavbar">
            <div className="container">
                <div className="row">
                    <div className="col-6 col-md-3 d-flex justify-content-center ps-0">
                        <div className="topbar-time"><span>Open hours: 8.00-18.00 Mon-Sat</span></div>
                    </div>
                    <div className="col-6 col-md-5 ps-0">
                        <div className="topbar-social-icon text-align-center">
                            <a href="#" className="social-icon"><i className="fa fa-facebook"></i></a>
                            <a href="#" className="social-icon"><i className="fa fa-google-plus"></i></a>
                            <a href="#" className="social-icon"><i className="fa fa-twitter"></i></a>
                            <a href="#" className="social-icon"><i className="fa fa-pinterest-p"></i></a>
                            <a href="#" className="social-icon"><i className="fa fa-instagram"></i></a>       
                        </div>
                    </div>
                    <div className="col-12 col-md-4 d-flex justify-content-center justify-content-md-end">
                        <div className="topbar-login-signup">
                            <div className="login-section"
                                onMouseEnter={() => setShowLogin(true)}
                                onMouseLeave={() => setShowLogin(false)}
                            >
                                <ul>
                                    <li>
                                        <a href="">
                                            <i className="fa fa-key"></i>Login
                                        </a>
                                        {showLogin && (
                                            <div class="login-form">
                                                <h4>Login</h4>
                                                <form action="#" method="post">
                                                    <div class="form-box">
                                                        <i class="fa fa-user"></i>
                                                        <input type="text" name="user-name" placeholder="Username"></input>
                                                    </div>
                                                    <div class="form-box">
                                                        <i class="fa fa-lock"></i>
                                                        <input type="password" name="user-password" placeholder="Password"></input>
                                                    </div>
                                                    <div class="button-box">
                                                        <button type="submit" class="login-btn">Login</button>
                                                    </div>
                                                </form>
                                            </div>
                                        )}
                                    </li>
                                </ul>
                            </div>
                            <div className="signup-section"
                                onMouseEnter={() => setShowSignup(true)}
                                onMouseLeave={() => setShowSignup(false)}
                            >
                                <ul>
                                    <li>
                                        <a href="">
                                            <i className="fa fa-lock"></i>Signup 
                                        </a>
                                        {showSignup && (
                                            <div class="signup-form">
                                                <h4>Signup</h4>
                                                <form action="#" method="post">
                                                    <div class="signup-form-box">
                                                        <i class="fa fa-user"></i>
                                                        <input type="text" name="user-name" placeholder="Username"></input>
                                                    </div>
                                                    <div class="signup-form-box">
                                                        <i class="fa fa-lock"></i>
                                                        <input type="password" name="user-password" placeholder="Password"></input>
                                                    </div>
                                                    <div class="signup-form-box">
                                                        <i class="fa fa-envelope"></i>
                                                        <input type="email" name="user-email" placeholder="Email"></input>
                                                    </div>

                                                    <div class="register-button-box">
                                                        <button type="submit" class="signup-btn">Register</button>
                                                    </div>
                                                </form>
                                            </div>
                                        )}
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopNavbar;