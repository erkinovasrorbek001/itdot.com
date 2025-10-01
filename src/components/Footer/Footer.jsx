import React from 'react';
import { FaFacebookF } from "react-icons/fa";
import { BsInstagram } from "react-icons/bs";
import { PiTelegramLogoDuotone } from "react-icons/pi";
import { RiYoutubeLine } from "react-icons/ri";
import { FaPhoneAlt } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";

function Footer() {
  return (
    <div className="Footer bg-[#003A42] text-white py-6">
      <div className="Footer__container max-w-[1400px] mx-auto px-4">
        <nav className="Footer__nav flex flex-col lg:flex-row items-center lg:items-start justify-between gap-6">
          {/* Logo */}
          <div className="Footer__logo">
            <img
              src="https://itdotcom.uz/module/Site/View/Template/itdotcom/images/logo.png"
              alt="Logo"
              className="w-[180px] object-contain"
            />
          </div>

          {/* Address & Phone */}
          <div className="Footer__center flex flex-col items-center lg:items-start gap-3 text-center lg:text-left">
            <h1 className="Footer__title flex items-start gap-2 max-w-[300px]">
              <IoLocationOutline className="text-[25px]" />
              O‘zbekiston, 100125, Toshkent, Mirzo-Ulug‘bek tumani, 69-uy
            </h1>
            <p className="Footer__text flex items-center gap-2">
              <FaPhoneAlt className="text-[25px]" />
              +99871 200-70-50
            </p>
          </div>

          {/* Social Icons */}
          <div className="Footer__right flex items-center justify-center gap-4 text-white text-[25px]">
            <FaFacebookF className="hover:text-gray-300 transition" />
            <BsInstagram className="hover:text-gray-300 transition" />
            <PiTelegramLogoDuotone className="text-[30px] hover:text-gray-300 transition" />
            <RiYoutubeLine className="text-[35px] hover:text-gray-300 transition" />
          </div>
        </nav>
      </div>
    </div>
  );
}

export default Footer;
