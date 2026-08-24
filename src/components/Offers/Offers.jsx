import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import {
  OffersSection,
  HeaderBox,
  CardsWrapper,
  OfferCard,
  DiscountBadge,
  CardContent,
  ClaimButton,
} from './Offers.styles';

import perfume1 from '../../assets/images/image3.jpg';
import perfume2 from '../../assets/images/image4.jpg';

gsap.registerPlugin(ScrollTrigger);

export const Offers = () => {
  const leftCardRef = useRef(null);
  const rightCardRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(leftCardRef.current, {
        x: -80,
        opacity: 0,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      });

      gsap.from(rightCardRef.current, {
        x: 80,
        opacity: 0,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <OffersSection ref={containerRef}>
      <HeaderBox>
        <span className="subtitle">Limited Time Privileges</span>
        <h2>Exclusive <span>Offers</span></h2>
      </HeaderBox>

      <CardsWrapper>
        <OfferCard ref={leftCardRef}>
          <DiscountBadge>Save 15%</DiscountBadge>
          <img src={perfume1} alt="Aura Mystique" />
          <CardContent>
            <h3>Aura Mystique</h3>
            <div className="price-box">
              <span className="original">$158.00</span>
              <span className="discounted">$135.00</span>
            </div>
            <ClaimButton>Claim Offer</ClaimButton>
          </CardContent>
        </OfferCard>

        <OfferCard ref={rightCardRef}>
          <DiscountBadge>Save 15%</DiscountBadge>
          <img src={perfume2} alt="Red Orchid" />
          <CardContent>
            <h3>Red Orchid</h3>
            <div className="price-box">
              <span className="original">$176.00</span>
              <span className="discounted">$150.00</span>
            </div>
            <ClaimButton>Claim Offer</ClaimButton>
          </CardContent>
        </OfferCard>
      </CardsWrapper>
    </OffersSection>
  );
};