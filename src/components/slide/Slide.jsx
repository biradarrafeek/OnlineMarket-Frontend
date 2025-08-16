import React from "react";
import Slider from "infinite-react-carousel";

const Slide = ({ children, slidesToShow, arrowsScroll }) => {
  return (
    <div className="flex justify-center py-[100px]">
      <div className="w-[1400px] relative">
        <Slider
          slidesToShow={slidesToShow}
          arrowsScroll={arrowsScroll}
          className="static [&_.carousel-prev]:absolute [&_.carousel-prev]:top-0 [&_.carousel-prev]:bottom-0 [&_.carousel-prev]:left-[-25px] [&_.carousel-prev]:m-auto [&_.carousel-prev]:w-[50px] [&_.carousel-prev]:h-[50px] [&_.carousel-prev]:bg-[#f3f3f3] [&_.carousel-prev]:rounded-full
                     [&_.carousel-next]:absolute [&_.carousel-next]:top-0 [&_.carousel-next]:bottom-0 [&_.carousel-next]:m-auto [&_.carousel-next]:w-[50px] [&_.carousel-next]:h-[50px] [&_.carousel-next]:bg-[#f3f3f3] [&_.carousel-next]:rounded-full"
        >
          {children}
        </Slider>
      </div>
    </div>
  );
};

export default Slide;
