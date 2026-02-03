
import './OurClassesCom.css';
import OurClass1 from '../../../src/assets/Images/OurClass1.webp';
import OurClass2 from '../../../src/assets/Images/OurClass2.webp';
import OurClass3 from '../../../src/assets/Images/OurClass3.webp';


// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Pagination, Navigation } from 'swiper/modules';

const OurClassesCom = () => {
    return (
        <div className="OurClasses">
            <div className="container">
                <div className="row">
                    <div className="col-12 col-md-12 d-flex justify-content-center align-items-center">
                        <div className="Class-content">
                            <h2 className="text-center">OUR CLASSES</h2>
                            <p className="text-center">Our preschool program has six dedicated classes</p>
                            <div className=" class-icon-graduate d-flex justify-content-center align-items-center">
                                <span>________<i className="fa-solid fa-graduation-cap"></i>________</span>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-12 OurClass-carosol position-relative">
                        {/* Custom Navigation Buttons */}
                        <div className="custom-swiper-button-prev">❮</div>
                        <div className="custom-swiper-button-next">❯</div>
                        <div className="carosol-slide">
                            <Swiper
                                spaceBetween={30}
                                loop={true}
                                pagination={{
                                clickable: true,
                                }}
                                navigation={{
                                prevEl: '.custom-swiper-button-prev',
                                nextEl: '.custom-swiper-button-next',
                                }}
                                modules={[Pagination, Navigation]}
                                className="mySwiper"
                                breakpoints={{
                                    // when window width is >= 768px (medium and up)
                                    768: {
                                    slidesPerView: 3,
                                    },
                                    // when window width is < 768px (small screens)
                                    0: {
                                    slidesPerView: 1,
                                    },
                                }}
                            >
                                <SwiperSlide className="carosol-slide-img">
                                    <div className="slide-wrapper">
                                        <a href="#">
                                        <img src={OurClass1} alt="Slide 1" className="slide-image" />
                                        <span className="class-date">OCT 10 <br />2016</span>
                                        </a>
                                        {/* Title and Details Section */}
                                        <div className="slide-class-content">
                                            <h3 className="slide-class-title">Letter Match Class</h3>
                                            <p className="slide-class-details">
                                                The concept of the activity room is about 'Learning', through play, 
                                                in a totally different environment. The perfect <br></br>class for your child
                                                with the best.
                                            </p>
                                            <div className='d-flex justify-content-center align-items-center class-info'>
                                                <p>AGE: 5-6 YEARS |</p>
                                                <p>CLASS SIZE: 25</p>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="carosol-slide-img">
                                    <div className="slide-wrapper">
                                        <a href="#">
                                        <img src={OurClass2} alt="Slide 1" className="slide-image" />
                                        <span className="class-date">OCT 10 <br />2016</span>
                                        </a>

                                        {/* Title and Details Section */}
                                        <div className="slide-class-content">
                                            <h3 className="slide-class-title">Cool Math Class</h3>
                                            <p className="slide-class-details">
                                                The concept of the activity room is about 'Learning', through play, 
                                                in a totally different environment. The perfect <br></br>class for your child
                                                with the best.
                                            </p>
                                            <div className='d-flex justify-content-center align-items-center class-info'>
                                                <p>AGE: 5-6 YEARS |</p>
                                                <p>CLASS SIZE: 25</p>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="carosol-slide-img">
                                    <div className="slide-wrapper">
                                        <a href="#">
                                        <img src={OurClass3} alt="Slide 1" className="slide-image" />
                                        <span className="class-date">OCT 10 <br />2016</span>
                                        </a>

                                        {/* Title and Details Section */}
                                        <div className="slide-class-content">
                                            <h3 className="slide-class-title">Alphabet Matching Class</h3>
                                            <p className="slide-class-details">
                                                The concept of the activity room is about 'Learning', through play, 
                                                in a totally different environment. The perfect <br></br>class for your child
                                                with the best.
                                            </p>
                                            <div className='d-flex justify-content-center align-items-center class-info'>
                                                <p>AGE: 5-6 YEARS |</p>
                                                <p>CLASS SIZE: 25</p>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="carosol-slide-img">
                                    <div className="slide-wrapper">
                                        <a href="#">
                                        <img src={OurClass1} alt="Slide 1" className="slide-image" />
                                        <span className="class-date">OCT 10 <br />2016</span>
                                        </a>

                                        {/* Title and Details Section */}
                                        <div className="slide-class-content">
                                            <h3 className="slide-class-title">Letter Match Class</h3>
                                            <p className="slide-class-details">
                                                The concept of the activity room is about 'Learning', through play, 
                                                in a totally different environment. The perfect <br></br>class for your child
                                                with the best.
                                            </p>
                                            <div className='d-flex justify-content-center align-items-center class-info'>
                                                <p>AGE: 5-6 YEARS |</p>
                                                <p>CLASS SIZE: 25</p>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="carosol-slide-img">
                                    <div className="slide-wrapper">
                                        <a href="#">
                                        <img src={OurClass2} alt="Slide 1" className="slide-image" />
                                        <span className="class-date">OCT 10 <br />2016</span>
                                        </a>

                                        {/* Title and Details Section */}
                                        <div className="slide-class-content">
                                            <h3 className="slide-class-title">Cool Math Class</h3>
                                            <p className="slide-class-details">
                                                The concept of the activity room is about 'Learning', through play, 
                                                in a totally different environment. The perfect <br></br>class for your child
                                                with the best.
                                            </p>
                                            <div className='d-flex justify-content-center align-items-center class-info'>
                                                <p>AGE: 5-6 YEARS |</p>
                                                <p>CLASS SIZE: 25</p>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="carosol-slide-img">
                                    <div className="slide-wrapper">
                                        <a href="#">
                                        <img src={OurClass3} alt="Slide 1" className="slide-image" />
                                        <span className="class-date">OCT 10 <br />2016</span>
                                        </a>

                                        {/* Title and Details Section */}
                                        <div className="slide-class-content">
                                            <h3 className="slide-class-title">Alphabet Matching Class</h3>
                                            <p className="slide-class-details">
                                                The concept of the activity room is about 'Learning', through play, 
                                                in a totally different environment. The perfect <br></br>class for your child
                                                with the best.
                                            </p>
                                            <div className='d-flex justify-content-center align-items-center class-info'>
                                                <p>AGE: 5-6 YEARS |</p>
                                                <p>CLASS SIZE: 25</p>
                                            </div>
                                        </div>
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

export default OurClassesCom;