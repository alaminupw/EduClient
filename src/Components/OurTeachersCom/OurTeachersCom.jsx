import './OurTeachersCom.css';
import './OurTeachersInfoData.jsx';
import React, { useState } from "react";
import teachersInfodata from './OurTeachersInfoData.jsx';

import OurTeacher1 from '../../../src/assets/Images/OurTeacher1.webp';

import OurTeacher2 from '../../../src/assets/Images/OurTeacher2.png';
import OurTeacher3 from '../../../src/assets/Images/OurTeacher3.png';
import OurTeacher4 from '../../../src/assets/Images/OurTeacher4.png';
import OurTeacher5 from '../../../src/assets/Images/OurTeacher5.png';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Pagination, Navigation } from 'swiper/modules';

const OurTeachersCom = () => {
    const [selectedTeacher, setSelectedTeacher] = useState(teachersInfodata[0]); // default
    
    return(
        <div className="OurTeachers">
            <div className="container">
                <div className="row">
                    <div className="col-12 col-md-12 d-flex justify-content-center align-items-center">
                        <div className="Teachers-content">
                            <h2 className="text-center">OUR TEACHERS</h2>
                            <p className="text-center">We are glad to introduce our professional staff</p>
                            <div className=" Teachers-icon-graduate d-flex justify-content-center align-items-center">
                                <span>________<i className="fa-solid fa-graduation-cap"></i>________</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row mt-4">
                    <div className="col-lg-6 col-md-6 col-sm-12 col-12 d-flex justify-content-center align-items-center mb-4">
                        <div className="OurTeacher-img-left">
                            <img src={OurTeacher1} alt="main Teacher"></img>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-12 col-12">
                        <div className="OurTeacher-slide-right position-relative">
                                {/* ✅ Custom navigation buttons */}
                            <div className="Teachers-navigation">
                                <div className="Teachers-prev"><i className="fa fa-chevron-left"></i></div>
                                <div className="Teachers-next"><i className="fa fa-chevron-right"></i></div>
                            </div>
                            <Swiper
                                slidesPerView={4}
                                loop={true}
                                spaceBetween={30}
                                pagination={{ clickable: true }}
                                navigation={{
                                nextEl: ".Teachers-next",
                                prevEl: ".Teachers-prev",
                                }}
                                modules={[Pagination, Navigation]}
                                className="myTeacher"
                            >
                                    {teachersInfodata.map((teacher) => (
                                        <SwiperSlide key={teacher.id}>
                                        <div
                                            className={`Teacher-slide-img ${selectedTeacher.id === teacher.id ? "active" : ""}`}
                                            onClick={() => setSelectedTeacher(teacher)}
                                        >
                                            <img src={teacher.image} alt={teacher.name} />
                                        </div>
                                        </SwiperSlide>
                                    ))}

                                {/*
                                <SwiperSlide className="OurTeacher-slide">
                                    <div className="Teacher-slide-img">
                                        <a href="/">
                                        <img src={OurTeacher2} alt="Slide 2" className="" />
                                        </a>
                                    </div>
                                </SwiperSlide>

                                <SwiperSlide className="OurTeacher-slide">
                                    <div className="Teacher-slide-img">
                                        <a href="/">
                                        <img src={OurTeacher3} alt="Slide 2" className="" />
                                        </a>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="OurTeacher-slide">
                                    <div className="Teacher-slide-img">
                                        <a href="/">
                                        <img src={OurTeacher4} alt="Slide 2" className="" />
                                        </a>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="OurTeacher-slide">
                                    <div className="Teacher-slide-img">
                                        <a href="/">
                                        <img src={OurTeacher5} alt="Slide 2" className="" />
                                        </a>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="OurTeacher-slide">
                                    <div className="Teacher-slide-img">
                                        <a href="/">
                                        <img src={OurTeacher3} alt="Slide 2" className="" />
                                        </a>
                                    </div>
                                </SwiperSlide>
                                */}
   
                            </Swiper>
                        </div>
                        {/* Only Details */}
                        <div className="Teachers-details mb-5">
                            <h3>{selectedTeacher.name}</h3>
                            <p className="teacher-title">{selectedTeacher.title}</p>
                            <p><i className="fa fa-graduation-cap"></i> Degree: {selectedTeacher.degree}</p>
                            <p><i className="fa fa-star"></i> Experience: {selectedTeacher.experience}</p>
                            <p><i className="fa fa-edit"></i> Courses: {selectedTeacher.courses}</p>
                            <p className="teacher-description">{selectedTeacher.description}</p>
                        </div>
                        <div class="teacher-links d-flex  align-items-center">
                            <a href="#" tabindex="0"><i class="fa fa-facebook"></i>{selectedTeacher.facebook}</a>
                            <a href="#" tabindex="0"><i class="fa fa-google-plus"></i>{selectedTeacher.googleplus}</a>
                            <a href="#" tabindex="0"><i class="fa fa-twitter"></i>{selectedTeacher.twitter}</a>
                            <a href="#" tabindex="0"><i class="fa fa-instagram"></i>{selectedTeacher.instagram}</a>
                        </div>
                        <a href="#" class="button-default" tabindex="0">{selectedTeacher.viewprofile}</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OurTeachersCom;




