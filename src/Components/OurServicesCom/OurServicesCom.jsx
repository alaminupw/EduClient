import React from 'react';
import './OurServicesCom.css';
import OurServices1 from '../../../src/assets/Images/OurServices1.webp';

const OurServicesCom = () => {
    return (
        <div className="OurServices">
            <div className="container">
                <div className="row">
                    <div className="col-12 col-md-12 d-flex justify-content-center align-items-center">
                        <div className="Services-content">
                            <h2 className="text-center">Our Services</h2>
                            <p className="text-center">Our best services for your kids</p>
                            <div className=" Services-icon-graduate d-flex justify-content-center align-items-center">
                                <span>________<i className="fa-solid fa-graduation-cap"></i>________</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='row OurServices-bottom'>
                    <div className='col-12 col-md-4'>
                        <div className='service-item-left'>
                            <div className='service-item-content d-flex justify-content-end align-items-center'>
                                <div className='service-meals'>
                                    <h6 className='meals-title'>Meals Provided</h6> 
                                    <p className='meals-description'> 
                                        Lorem ipsum dolor sit amet cotetur adipisicing <br></br>elit, sed do mod tempor
                                        incididunt ut <br></br> labore etdolore.
                                    </p>
                                </div>
                                <div className='service-meals-icon'><i className='fa fa-cutlery'></i></div>
                            </div>
                            <div className='service-item-content d-flex justify-content-end align-items-center'>
                                <div className='service-meals'>
                                    <h6 className='meals-title'>Language Lessons</h6> 
                                    <p className='meals-description'> 
                                        Quidem laudantium itaque reiciendis inventore. <br></br>Nobis dolorem, odit ipsam ratione<br></br>minus quisquam iste.
                                    </p>
                                </div>
                                <div className='service-meals-icon'><i className='fa fa-language'></i></div>
                            </div>
                            <div className='service-item-content d-flex justify-content-end align-items-center'>
                                <div className='service-meals'>
                                    <h6 className='meals-title'>Transportation</h6> 
                                    <p className='meals-description'> 
                                        Lorem ipsum dolor sit amet cotetur adipisicing <br></br>elit, sed do mod tempor
                                        incididunt ut <br></br> labore etdolore.
                                    </p>
                                </div>
                                <div className='service-meals-icon'><i className='fa fa-bus'></i></div>
                            </div>
                        </div>
                    </div>
                    <div className='col-12 col-md-4 mt-5'>
                        <div className='service-item-middle'>
                            <img src={OurServices1}></img>
                        </div>
                    </div>

                    {/* start  our servicess right bottom*/}

                    <div className='col-12 col-md-4'>
                        <div className='service-item-right'>
                            <div className='service-item-content-right d-flex justify-content-start align-items-center'>
                                <div className='service-meals-icon-right'><i className='fa fa-calendar-check-o'></i></div>
                                <div className='service-meals-right'>
                                    <h6 className='meals-title-right'>Full Day Session</h6> 
                                    <p className='meals-description-right'> 
                                        Quibusdam harum est praesentium illo <br></br> ad 
                                        expedita nihil optio repellat, <br></br>
                                        fugiat obcaecati is sunt.
                                    </p>
                                </div> 
                            </div>
                            <div className='service-item-content-right d-flex justify-content-start align-items-center'>
                                <div className='service-meals-icon-right'><i className='fa fa-bookmark'></i></div>
                                <div className='service-meals-right'>
                                    <h6 className='meals-title-right'>Special Education</h6> 
                                    <p className='meals-description-right'> 
                                        voluptatem, cupiditate eveniet dolores <br></br>inventore 
                                        delectus vel eius molestias <br></br>tho minus, corporis.
                                    </p>
                                </div> 
                            </div>
                            <div className='service-item-content-right d-flex justify-content-start align-items-center'>
                                <div className='service-meals-icon-right'><i className='fa fa-graduation-cap'></i></div>
                                <div className='service-meals-right'>
                                    <h6 className='meals-title-right'>Special Education</h6> 
                                    <p className='meals-description-right'> 
                                        Et, itaque adipisci blanditiis eaque inventore<br></br> 
                                        tempore cum commodi, dicta quisquam <br></br>similique magnam
                                    </p>
                                </div> 
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OurServicesCom;