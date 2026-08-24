import React, { useState } from 'react';
import { Nav, Logo, NavLinks, NavCTA, Hamburger, MobileMenu } from './Navbar.styles';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Nav>
      <Logo href="#">ESS<span>VIA</span></Logo>

      {/* Desktop Links */}
      <NavLinks>
        <li><a href="#home">Home</a></li>
        <li><a href="#favorites">Favorites</a></li>
        <li><a href="#about">About Us</a></li>
        <li><a href="#offers">Offers</a></li>
        <li><a href="#reviews">Reviews</a></li>
      </NavLinks>

      <NavCTA className="desktop-btn">Order Now</NavCTA>

      {/* Mobile Hamburger Button */}
      <Hamburger onClick={() => setIsOpen(!isOpen)} isOpen={isOpen}>
        <span />
        <span />
        <span />
      </Hamburger>

      {/* Mobile Menu Drawer */}
      <MobileMenu isOpen={isOpen}>
        <ul onClick={() => setIsOpen(false)}>
          <li><a href="#home">Home</a></li>
          <li><a href="#favorites">Favorites</a></li>
          <li><a href="#about">About Us</a></li>
          <li><a href="#offers">Offers</a></li>
          <li><a href="#reviews">Reviews</a></li>
        </ul>
        <NavCTA onClick={() => setIsOpen(false)}>Order Now</NavCTA>
      </MobileMenu>
    </Nav>
  );
};