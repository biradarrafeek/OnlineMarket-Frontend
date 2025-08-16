import React from "react";
import Featured from "../../components/featured/Featured";
import TrustedBy from "../../components/trustedBy/TrustedBy";
import Slide from "../../components/slide/Slide";
import CatCard from "../../components/catCard/CatCard";
import ProjectCard from "../../components/projectCard/ProjectCard";
import { cards, projects } from "../../data";

function Home() {
  return (
    <div className="w-full">
      <Featured />
      <TrustedBy />
      
      {/* Category Cards */}
      <Slide slidesToShow={5} arrowsScroll={5}>
        {cards.map((card) => (
          <CatCard key={card.id} card={card} />
        ))}
      </Slide>

      {/* Features Section */}
      <div className="bg-[#f1fdf7] flex justify-center py-24">
        <div className="w-full max-w-[1400px] flex gap-[200px] items-center flex-wrap px-4">
          <div className="flex flex-col gap-4 flex-[2]">
            <h1 className="font-medium mb-2 text-2xl">A whole world of freelance talent at your fingertips</h1>
            
            <div className="flex items-center gap-2 text-lg text-gray-600 font-medium">
              <img src="./img/check.png" alt="" className="w-6 h-6" />
              The best for every budget
            </div>
            <p className="text-gray-500 text-base leading-7 tracking-wide font-light">
              Find high-quality services at every price point. No hourly rates, just project-based pricing.
            </p>

            <div className="flex items-center gap-2 text-lg text-gray-600 font-medium">
              <img src="./img/check.png" alt="" className="w-6 h-6" />
              Quality work done quickly
            </div>
            <p className="text-gray-500 text-base leading-7 tracking-wide font-light">
              Find the right freelancer to begin working on your project within minutes.
            </p>

            <div className="flex items-center gap-2 text-lg text-gray-600 font-medium">
              <img src="./img/check.png" alt="" className="w-6 h-6" />
              Protected payments, every time
            </div>
            <p className="text-gray-500 text-base leading-7 tracking-wide font-light">
              Always know what you'll pay upfront. Your payment isn't released until you approve the work.
            </p>

            <div className="flex items-center gap-2 text-lg text-gray-600 font-medium">
              <img src="./img/check.png" alt="" className="w-6 h-6" />
              24/7 support
            </div>
            <p className="text-gray-500 text-base leading-7 tracking-wide font-light">
              Find high-quality services at every price point. No hourly rates, just project-based pricing.
            </p>
          </div>
          <div className="flex-[3]">
            <video src="./img/video.mp4" controls className="w-full max-w-[720px]" />
          </div>
        </div>
      </div>

      {/* Explore Section */}
      <div className="flex justify-center py-24">
        <div className="w-full max-w-[1400px] px-4">
          <h1 className="text-gray-700 text-2xl font-semibold mb-6">Explore the marketplace</h1>
          <div className="flex flex-wrap justify-between gap-y-8">
            {[
              ["Graphics & Design", "graphics-design.d32a2f8.svg"],
              ["Digital Marketing", "online-marketing.74e221b.svg"],
              ["Writing & Translation", "writing-translation.32ebe2e.svg"],
              ["Video & Animation", "video-animation.f0d9d71.svg"],
              ["Music & Audio", "music-audio.320af20.svg"],
              ["Programming & Tech", "programming.9362366.svg"],
              ["Business", "business.bbdf319.svg"],
              ["Lifestyle", "lifestyle.745b575.svg"],
              ["Data", "data.718910f.svg"],
              ["Photography", "photography.01cf943.svg"]
            ].map(([title, img], idx) => (
              <div key={idx} className="w-[250px] h-[150px] flex flex-col items-center justify-center text-center gap-2 cursor-pointer group">
                <img src={`https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/${img}`} alt="" className="w-[50px] h-[50px]" />
                <div className="w-[50px] h-[2px] bg-gray-300 transition-all duration-300 ease-in-out group-hover:w-[80px] group-hover:bg-green-500"></div>
                <span className="font-light">{title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Business Features Section */}
      <div className="bg-[#0d084d] text-white flex justify-center py-24">
        <div className="w-full max-w-[1400px] flex gap-[200px] items-center flex-wrap px-4">
          <div className="flex flex-col gap-4 flex-[2]">
            <h1 className="text-2xl font-semibold">
              fiverr <i className="font-light">business</i>
            </h1>
            <h1 className="text-2xl font-semibold">
              A business solution designed for <i className="font-light">teams</i>
            </h1>
            <p className="text-white font-light text-base leading-7 mb-5">
              Upgrade to a curated experience packed with tools and benefits, dedicated to businesses
            </p>

            <div className="flex items-center gap-2 text-white text-sm font-light">
              <img src="./img/check.png" alt="" className="w-6 h-6" />
              Connect to freelancers with proven business experience
            </div>

            <div className="flex items-center gap-2 text-white text-sm font-light">
              <img src="./img/check.png" alt="" className="w-6 h-6" />
              Get matched with the perfect talent by a customer success manager
            </div>

            <div className="flex items-center gap-2 text-white text-sm font-light">
              <img src="./img/check.png" alt="" className="w-6 h-6" />
              Manage teamwork and boost productivity with one powerful workspace
            </div>

            <button className="mt-5 bg-green-500 text-white py-2 px-5 rounded text-base hover:bg-green-600">
              Explore Fiverr Business
            </button>
          </div>
          <div className="flex-[3]">
            <img
              src="https://fiverr-res.cloudinary.com/q_auto,f_auto,w_870,dpr_2.0/v1/attachments/generic_asset/asset/d9c17ceebda44764b591a8074a898e63-1599597624768/business-desktop-870-x2.png"
              alt=""
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Project Cards */}
      <Slide slidesToShow={4} arrowsScroll={4}>
        {projects.map((card) => (
          <ProjectCard key={card.id} card={card} />
        ))}
      </Slide>
    </div>
  );
}

export default Home;
