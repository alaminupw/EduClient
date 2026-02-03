
import './ManubarCom.css';
import logo1 from '../../../src/assets/Images/logo1.webp';

import React, { useState } from "react";

const ManubarCom = () => {
    const [showHOME, setShowHOME] = useState(false);
    const [showCLASSES, setShowCLASSES] = useState(false);
    const [showTEACHERS, setShowTEACHERS] = useState(false);
    const [showPAGES, setShowPAGES] = useState(false);
    const [showBLOG, setShowBLOG] = useState(false);

    const [isVisible, setIsVisible] = useState(false);


    return(
        <div className="Mainmanu-area">
            <div className="container">
                <div className="Mainmanu-edu">
                    <div className="row">
                        <div className="col-6 col-md-3 d-flex justify-content-center">
                            <div className="logo-edu">
                                <a href="#" alt="" >
                                    <img src={logo1}></img>
                                </a>
                            </div>
                        </div>
                        <div className="col-6 col-md-9 d-flex justify-content-center justify-content-md-end">
                            <div className="manu-content">
                                <nav class="navbar navbar-expand-lg">
                                    <div class="container-fluid nav-container">
                                        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                                            <span class="navbar-toggler-icon"></span>
                                        </button>
                                        <div className="collapse navbar-collapse manu-items" id="navbarNavDropdown">
                                            <ul className="navbar-nav">
                                                <li className="nav-item dropdown"
                                                    onMouseEnter={() => setShowHOME(true)}
                                                    onMouseLeave={() => setShowHOME(false)}
                                                >
                                                    <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                    HOME
                                                    </a>
                                                    {showHOME && (
                                                        <ul className="dropdown-menu dropdown-content-menu">
                                                            <li><a className="dropdown-item" href="#">Home Page1</a></li>
                                                            <li><a className="dropdown-item" href="#">Home Page2</a></li>
                                                            <li><a className="dropdown-item" href="#">Home Page3</a></li>
                                                            <li><a className="dropdown-item" href="#">Home Page4</a></li>
                                                        </ul>
                                                    )}
                                                </li>
                                                <li className="nav-item">
                                                    <a className="nav-link" href="#">ABOUT US</a>
                                                </li>
                                                <li class="nav-item dropdown"
                                                    onMouseEnter={() => setShowCLASSES(true)}
                                                    onMouseLeave={() => setShowCLASSES(false)}
                                                >
                                                    <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                    CLASSES
                                                    </a>
                                                    {showCLASSES && (
                                                    <ul class="dropdown-menu dropdown-content-menu">
                                                        <li><a class="dropdown-item" href="#">Classess Grid</a></li>
                                                        <li><a class="dropdown-item" href="#">Classess List</a></li>
                                                        <li><a class="dropdown-item" href="#">Classess Details</a></li>
                                                    </ul>
                                                    )}
                                                </li>
                                                <li class="nav-item dropdown"
                                                    onMouseEnter={() => setShowTEACHERS(true)}
                                                    onMouseLeave={() => setShowTEACHERS(false)}
                                                >
                                                    <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                    TEACHERS 
                                                    </a>
                                                    {showTEACHERS && (
                                                    <ul class="dropdown-menu dropdown-content-menu">
                                                        <li><a class="dropdown-item" href="#">Teachers Info</a></li>
                                                        <li><a class="dropdown-item" href="#">Teachers List</a></li>
                                                        <li><a class="dropdown-item" href="#">Teachers</a></li>
                                                    </ul>
                                                    )}
                                                </li>
                                                <li class="nav-item">
                                                    <a class="nav-link" href="#">GALLERY</a>
                                                </li>
                                                <li class="nav-item dropdown"
                                                    onMouseEnter={() => setShowPAGES(true)}
                                                    onMouseLeave={() => setShowPAGES(false)}
                                                >
                                                    <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                    PAGES 
                                                    </a>
                                                    {showPAGES && (
                                                    <ul class="dropdown-menu dropdown-content-menu">
                                                        <li><a class="dropdown-item" href="#">About Us</a></li>
                                                        <li><a class="dropdown-item" href="#">Classess</a></li>
                                                        <li><a class="dropdown-item" href="#">Teachers</a></li>
                                                        <li><a class="dropdown-item" href="#">Gallery</a></li>
                                                        <li><a class="dropdown-item" href="#">Blog</a></li>
                                                        <li><a class="dropdown-item" href="#">Contact</a></li>
                                                    </ul>
                                                    )}
                                                </li>
                                                <li class="nav-item dropdown"
                                                    onMouseEnter={() => setShowBLOG(true)}
                                                    onMouseLeave={() => setShowBLOG(false)}
                                                >
                                                    <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                    BLOG 
                                                    </a>
                                                    {showBLOG && (
                                                    <ul class="dropdown-menu dropdown-content-menu">
                                                        <li><a class="dropdown-item" href="#">Blog List</a></li>
                                                        <li><a class="dropdown-item" href="#">Blog Details</a></li>
                                                        <li><a class="dropdown-item" href="#">TopBlog </a></li>
                                                    </ul>
                                                    )}
                                                </li>
                                                <li class="nav-item">
                                                    <a class="nav-link" href="#">CONTACT</a>
                                                </li>
                                            </ul>
                                            <ul className="header-search"
                                                onMouseEnter={() => setIsVisible(true)} 
                                                onMouseLeave={() => setIsVisible(false)}
                                            >
                                                <li className="search-menu">
                                                    <i id="toggle-search" className="fa fa-search"></i>
                                                </li>
                                                {isVisible && (
                                                <div className="search-option">
                                                    <div className="search-form">
                                                        <form id="search-form" action="#">
                                                            <input className="input-search"type="search" placeholder="Search here..." name="search"></input>
                                                            <button type="submit" className='submit'>
                                                                <span><i class="fa fa-search"></i></span>
                                                            </button>
                                                        </form>                                
                                                    </div>
                                                </div>
                                                )}
                                            </ul>
                                        </div>
                                    </div>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManubarCom;