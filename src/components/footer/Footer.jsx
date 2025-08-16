import React from "react";

function Footer() {
  return (
    <div className="flex justify-center text-[#666] my-[50px]">
      <div className="w-[1400px] px-4">
        {/* Top Section */}
        <div className="flex flex-wrap justify-between gap-10 mb-12">
          {/* Categories */}
          <div className="flex flex-col gap-5 min-w-[150px]">
            <h2 className="text-[16px] text-[#555] font-semibold">Categories</h2>
            <span className="font-light">Graphics & Design</span>
            <span className="font-light">Digital Marketing</span>
            <span className="font-light">Writing & Translation</span>
            <span className="font-light">Video & Animation</span>
            <span className="font-light">Music & Audio</span>
            <span className="font-light">Programming & Tech</span>
            <span className="font-light">Data</span>
            <span className="font-light">Business</span>
            <span className="font-light">Lifestyle</span>
            <span className="font-light">Photography</span>
            <span className="font-light">Sitemap</span>
          </div>

          {/* About */}
          <div className="flex flex-col gap-5 min-w-[150px]">
            <h2 className="text-[16px] text-[#555] font-semibold">About</h2>
            <span className="font-light">Press & News</span>
            <span className="font-light">Partnerships</span>
            <span className="font-light">Privacy Policy</span>
            <span className="font-light">Terms of Service</span>
            <span className="font-light">Intellectual Property Claims</span>
            <span className="font-light">Investor Relations</span>
            <span className="font-light">Contact Sales</span>
          </div>

          {/* Support */}
          <div className="flex flex-col gap-5 min-w-[150px]">
            <h2 className="text-[16px] text-[#555] font-semibold">Support</h2>
            <span className="font-light">Help & Support</span>
            <span className="font-light">Trust & Safety</span>
            <span className="font-light">Selling on Fiverr</span>
            <span className="font-light">Buying on Fiverr</span>
          </div>

          {/* Community */}
          <div className="flex flex-col gap-5 min-w-[150px]">
            <h2 className="text-[16px] text-[#555] font-semibold">Community</h2>
            <span className="font-light">Customer Success Stories</span>
            <span className="font-light">Community hub</span>
            <span className="font-light">Forum</span>
            <span className="font-light">Events</span>
            <span className="font-light">Blog</span>
            <span className="font-light">Influencers</span>
            <span className="font-light">Affiliates</span>
            <span className="font-light">Podcast</span>
            <span className="font-light">Invite a Friend</span>
            <span className="font-light">Become a Seller</span>
            <span className="font-light">Community Standards</span>
          </div>

          {/* More From Fiverr */}
          <div className="flex flex-col gap-5 min-w-[150px]">
            <h2 className="text-[16px] text-[#555] font-semibold">More From Fiverr</h2>
            <span className="font-light">Fiverr Business</span>
            <span className="font-light">Fiverr Pro</span>
            <span className="font-light">Fiverr Logo Maker</span>
            <span className="font-light">Fiverr Guides</span>
            <span className="font-light">Get Inspired</span>
            <span className="font-light">Fiverr Select</span>
            <span className="font-light">ClearVoice</span>
            <span className="font-light">Fiverr Workspace</span>
            <span className="font-light">Learn</span>
            <span className="font-light">Working Not Working</span>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-[50px] border-[#ebe9e9]" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left */}
          <div className="flex items-center gap-4 whitespace-nowrap">
            <h2 className="text-xl font-bold">fiverr</h2>
            <span className="text-sm">© Fiverr International Ltd. 2023</span>
          </div>

          {/* Right */}
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex gap-5">
              <img src="/img/twitter.png" alt="Twitter" className="w-6 h-6" />
              <img src="/img/facebook.png" alt="Facebook" className="w-6 h-6" />
              <img src="/img/linkedin.png" alt="LinkedIn" className="w-6 h-6" />
              <img src="/img/pinterest.png" alt="Pinterest" className="w-6 h-6" />
              <img src="/img/instagram.png" alt="Instagram" className="w-6 h-6" />
            </div>

            <div className="flex items-center gap-2">
              <img src="/img/language.png" alt="Language" className="w-6 h-6" />
              <span>English</span>
            </div>

            <div className="flex items-center gap-2">
              <img src="/img/coin.png" alt="Currency" className="w-6 h-6" />
              <span>USD</span>
            </div>

            <img src="/img/accessibility.png" alt="Accessibility" className="w-6 h-6" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
