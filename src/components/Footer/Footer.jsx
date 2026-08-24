import React from 'react';
import {
  FooterContainer,
  NewsletterBox,
  InputGroup,
  FooterMain,
  BrandInfo,
  FooterLinksGroup,
  FooterBottom,
  AnimatedWatermarkBanner,
} from './Footer.styles';

export const Footer = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <FooterContainer>
      <NewsletterBox>
        <span className="subtitle">Privilege Club</span>
        <h3>Subscribe & Get <span>15% Off</span></h3>
        <InputGroup onSubmit={handleSubmit}>
          <input type="email" placeholder="Enter your email address..." required />
          <button type="submit">Join</button>
        </InputGroup>
      </NewsletterBox>

      <FooterMain>
        <BrandInfo>
          <h1>ESSVIA</h1>
          <p>Haute Parfumerie crafting memory through scent. Handcrafted French essences for the refined soul.</p>
        </BrandInfo>

        <FooterLinksGroup>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#favorites">Favorites</a></li>
            <li><a href="#about">About</a></li>
          </ul>
          <ul>
            <li><a href="#offers">Offers</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </FooterLinksGroup>
      </FooterMain>

      <FooterBottom>
        <p>© 2026 ESSVIA Fragrances. All rights reserved.</p>
        
        {/* Full Width Vibrant Animated Watermark */}
        <AnimatedWatermarkBanner 
          href="https://alphagenz.digital" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          ✦ AlphaGenz.Digital ✦
        </AnimatedWatermarkBanner>
      </FooterBottom>
    </FooterContainer>
  );
};