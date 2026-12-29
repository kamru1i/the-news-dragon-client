import React from "react";

const Footer = () => {
  return (
    <footer className="py-3 mt-4 border-top">
      <p className="text-center text-secondary m-0">
        <small>
          © {new Date().getFullYear()} The News Dragon. All rights reserved.
        </small>
      </p>
    </footer>
  );
};

export default Footer;
