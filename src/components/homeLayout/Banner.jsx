import React from 'react';
import image from '../../assets/pexels-valeriya-72874.jpg'
import image2 from '../../assets/pexels-alesiakozik-7797449.jpg'
import image3 from '../../assets/pexels-delbeautybox-211032-853427.jpg'
import image4 from '../../assets/pexels-jhong-pascua-1062908-3018845.jpg'

const Banner = () => {
  return (
    <div className="carousel  pt-10 w-11/12 mx-auto items-center flex">
  <div id="slide1" className="carousel-item relative w-full">
    <img
      src={image}
      className="w-full h-[600px] rounded-2xl" />
    <div className="absolute left-5 right-5 top-80  flex -translate-y-1/2 transform justify-between">
      <a href="#slide4" className="btn btn-circle">❮</a>
      <a href="#slide2" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide2" className="carousel-item relative w-full">
    <img
      src={image2}
      className="w-full h-[600px] rounded-2xl" />
    <div className="absolute left-5 right-5 top-80 flex -translate-y-1/2 transform justify-between">
      <a href="#slide1" className="btn btn-circle">❮</a>
      <a href="#slide3" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide3" className="carousel-item relative w-full">
    <img
      src={image3}
      className="w-full h-[600px] rounded-2xl" />
    <div className="absolute left-5 right-5 top-80 flex -translate-y-1/2 transform justify-between">
      <a href="#slide2" className="btn btn-circle">❮</a>
      <a href="#slide4" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide4" className="carousel-item relative w-full">
    <img
      src={image4}
      className="w-full h-[600px] rounded-2xl" />
    <div className="absolute left-5 right-5 top-80 flex -translate-y-1/2 transform justify-between">
      <a href="#slide3" className="btn btn-circle">❮</a>
      <a href="#slide1" className="btn btn-circle">❯</a>
    </div>
  </div>
  
</div>

  );
};

export default Banner;