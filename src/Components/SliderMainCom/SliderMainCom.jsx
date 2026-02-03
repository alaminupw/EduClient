import React, {useState} from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import './SliderMainCom.css';
import slide1 from '../../../src/assets/Images/slide1.webp';
import slide2 from '../../../src/assets/Images/slide2.webp';

// import required modules
import { Pagination, Navigation } from 'swiper/modules';

import 'animate.css';

const SliderMainCom =() => {
  const [animationKey, setAnimationKey] = useState(0);
  const handleSlideChange = () => {
    setAnimationKey(prev => prev + 1); /* every slide change  for content animate  */
  };

  return (
    <div className='main-slide'>
        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          loop={true}
          pagination={{clickable: true,}}
          navigation={true}
          modules={[Pagination, Navigation]}
          className="mySwiper"
          onSlideChange={handleSlideChange}  /* every slide change  for content animate  */
        >
      <div className='container-fluid'>
        <div className='row'>
          <div className='col-12 col-md-12 d-flex justify-content-center align-items-center'>
            <SwiperSlide className='slide-img slide-wrapper'><img src={slide1} alt="Slide 1"></img>
            <div className="slide-content" key={`slide1-${animationKey}`}>
              <div className="Kids-content">
                <h2 className="animate__animated animate__zoomInDown">EDUCATION FOR KIDS</h2>
              </div>
              <div className="Kids-details-content">
                <p className="animate__animated animate__fadeInUp">
                  Donec sollicitudin lacus in felis luctus blandit. Ut hendrerit <br />
                  mattis justo at susp, vivamus orci urna.
                </p>
                <div className='Enroll-content d-flex justify-content-center align-items-center'>
                  <a href="" className='animate__animated animate__zoomInUp'>ENROLL YOUR CHILD</a>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className='slide-img slide-wrapper'><img src={slide2} alt="Slide 2"></img>
            <div className="slide-content" key={`slide2-${animationKey}`}>
              <div className="Kids-content">
                <h2 className="animate__animated animate__fadeInLeft">EDUCATION FOR KIDS</h2>
              </div>
              <div className="Kids-details-content">
                <p className="animate__animated animate__fadeInUp">
                  Donec sollicitudin lacus in felis luctus blandit. Ut hendrerit <br />
                  mattis justo at susp, vivamus orci urna.
                </p>
                <div className='Enroll-content d-flex justify-content-center align-items-center'>
                  <a href="" className='animate__animated animate__zoomInUp'>ENROLL YOUR CHILD</a>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className='slide-img slide-wrapper'><img src={slide1} alt="Slide 1"></img>
            <div className="slide-content" key={`slide3-${animationKey}`}>
              <div className="Kids-content">
                <h2 className="animate__animated animate__slideInDown">EDUCATION FOR KIDS</h2>
              </div>
              <div className="Kids-details-content">
                <p className="animate__animated animate__fadeInUp">
                  Donec sollicitudin lacus in felis luctus blandit. Ut hendrerit <br />
                  mattis justo at susp, vivamus orci urna.
                </p>
                <div className='Enroll-content d-flex justify-content-center align-items-center'>
                  <a href="" className='animate__animated animate__zoomIn'>ENROLL YOUR CHILD</a>
                </div>
              </div>
            </div>
          </SwiperSlide>
          </div>
        </div>
      </div>
        </Swiper>
    </div>
  );
}

export default SliderMainCom;
