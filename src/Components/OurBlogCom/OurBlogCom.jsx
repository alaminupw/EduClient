import './OurBlogCom.css';
import blog1 from '../../../src/assets/Images/blog1.webp'
import blog2 from '../../../src/assets/Images/blog2.webp'
import blog3 from '../../../src/assets/Images/blog3.webp'


import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Pagination, Navigation } from 'swiper/modules';

const OurBlogCom = () => {
    return(
        <div className="OurBlog">
            <div className="container">
                <div className="row">
                    <div className="col-12 col-md-12 d-flex justify-content-center align-items-center">
                        <div className="Blog-Area">
                            <h2 className="text-center">OUR BLOG</h2>
                            <p className="text-center">Latest news & event of our schools</p>
                            <div className=" blog-icon-graduate d-flex justify-content-center align-items-center">
                                <span>________<i className="fa-solid fa-graduation-cap"></i>________</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-12 col-md-12">
                        <div className="Slide-Area">
                            <div className="blog-swiper-button-prev">❮</div>
                            <div className="blog-swiper-button-next">❯</div>
                            <Swiper
                            slidesPerView={3}
                            spaceBetween={20}
                            pagination={{
                            clickable: true,
                            }}
                            navigation={{
                                prevEl: '.blog-swiper-button-prev',
                                nextEl: '.blog-swiper-button-next',
                            }}
                            breakpoints={{
                            1024: { slidesPerView: 3 }, // Desktop
                            768: { slidesPerView: 2 },  // Tablet
                            480: { slidesPerView: 1 },   // Mobile
                            400: { slidesPerView: 1 }   // Mobile
                            }}
                            modules={[Pagination, Navigation]}
                            className="myBlogswiper"
                            >
                                <SwiperSlide className='blog-slide'>
                                    <a href='#'><img src={blog1}></img></a>
                                    <div className='blog-slide-content'>
                                        <h4>Swimming Lessons at New Pool</h4>
                                        <span><i className='fa fa-calendar'></i>27 Jan, 2014</span>
                                        <p>The concept of the activity room is about 'Learning', through play, 
                                            in a totally different environment. The perfect class <br></br>for your child with the best.</p>
                                        <p><a href=''>Read more</a></p>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className='blog-slide'>
                                    <a href='#'><img src={blog2}></img></a>
                                    <div className='blog-slide-content'>
                                        <h4>Swimming Lessons at New Pool</h4>
                                        <span><i className='fa fa-calendar'></i>27 Jan, 2014</span>
                                        <p>The concept of the activity room is about 'Learning', through play, 
                                            in a totally different environment. The perfect class <br></br>for your child with the best.</p>
                                        <p><a href=''>Read more</a></p>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className='blog-slide'>
                                    <a href='#'><img src={blog3}></img></a>
                                    <div className='blog-slide-content'>
                                        <h4>Swimming Lessons at New Pool</h4>
                                        <span><i className='fa fa-calendar'></i>27 Jan, 2014</span>
                                        <p>The concept of the activity room is about 'Learning', through play, 
                                            in a totally different environment. The perfect class <br></br>for your child with the best.</p>
                                        <p><a href=''>Read more</a></p>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className='blog-slide'>
                                    <a href='#'><img src={blog1}></img></a>
                                    <div className='blog-slide-content'>
                                        <h4>Swimming Lessons at New Pool</h4>
                                        <span><i className='fa fa-calendar'></i>27 Jan, 2014</span>
                                        <p>The concept of the activity room is about 'Learning', through play, 
                                            in a totally different environment. The perfect class <br></br>for your child with the best.</p>
                                        <p><a href=''>Read more</a></p>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className='blog-slide'>
                                    <a href='#'><img src={blog3}></img></a>
                                    <div className='blog-slide-content'>
                                        <h4>Swimming Lessons at New Pool</h4>
                                        <span><i className='fa fa-calendar'></i>27 Jan, 2014</span>
                                        <p>The concept of the activity room is about 'Learning', through play, 
                                            in a totally different environment. The perfect class <br></br>for your child with the best.</p>
                                        <p><a href=''>Read more</a></p>
                                    </div>
                                </SwiperSlide>
                            </Swiper>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OurBlogCom;
