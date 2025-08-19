import React from "react";

const Footer = () => (
  <footer className=" text-white text-center py-4 fixed left-0 bottom-0 w-full z-50">
    <p className="m-0 text-base tracking-wide">
      &copy; {new Date().getFullYear()} Weather App. All rights reserved.
    </p>
  </footer>
);

export default Footer;
