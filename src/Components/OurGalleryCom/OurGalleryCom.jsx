import './OurGalleryCom.css';
import React, { useState } from "react";
import galleryImages from './GalleryImageAll.jsx';

import { Swiper, SwiperSlide } from "swiper/react";
import { Grid, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";

const categories = ['All', 'Drawing', 'Excursions', 'Courses', 'Play time'];

const OurGalleryCom = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages =
    activeCategory === 'All'
      ? galleryImages
      : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div className="OurGallery">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <div className="Gallery-content">
              <h2>OUR GALLERY</h2>
              <p>Discover Our Kindergarten Photo Gallery</p>
              <div className="Gallery-icon-graduate">
                <span>________<i className="fa-solid fa-graduation-cap"></i>________</span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="row mt-4 mb-4">
          <div className="col-12 col-sm-12 col-md-12 Gallery-items">
            <ul className="nav justify-content-center">
              {categories.map((cat, index) => (
                <li className="nav-item" key={index}>
                  <button
                    className={`nav-link ${activeCategory === cat ? "active" : ""}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Swiper Gallery */}
        <div className="row">
          <div className="col-12 col-sm-12 col-md-12">
            <Swiper
              slidesPerView={4}
                  breakpoints={{
                  1024: { slidesPerView: 4, grid: { rows: 2, fill: 'row' } },
                  768: { slidesPerView: 2, grid: { rows: 2, fill: 'row' } },
                  480: { slidesPerView: 2, grid: { rows: 2, fill: 'row' } },
                  400: { slidesPerView: 1, grid: { rows: 2, fill: 'row' } },
                }}
              spaceBetween={20}
              pagination={{ clickable: true }}
              modules={[Grid, Pagination]}
              className="mygallery"

            >
              {filteredImages.map((img) => (
                <SwiperSlide className="gallery-img" key={img.id}>
                  <img src={img.image} alt={`gallery ${img.id}`} />
                  {img.gtitle && (
                    <a href="#">
                      <span className="gallery-wise-title">{img.gtitle}</span>
                    </a>
                  )}
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurGalleryCom;
