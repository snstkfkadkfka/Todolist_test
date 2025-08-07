import React from 'react';
import {Pagination, Navigation, Autoplay} from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import './SwioerSlider.scss';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';

function mySwiper(){
  return(
    <Swiper
      modules={[Pagination, Navigation, Autoplay]}
      loop={true}
      centeredSlides={true}
      spaceBetween={20}
      slidesPerView={2}
      navigation
      pagination={{clickable:true}}
      // scrollbar={{draggable:true}}
      // onSwiper={swiper=> console.log(swiper)}
      // onSlideChange={()=> console.log("slide change")}
      autoplay={{delay:5000,disableOnInteraction:false}}
    >
      <SwiperSlide>Slide 01</SwiperSlide>
      <SwiperSlide>Slide 02</SwiperSlide>
      <SwiperSlide>Slide 03</SwiperSlide>
      <SwiperSlide>Slide 04</SwiperSlide>
    </Swiper>
  )
}

export default mySwiper;