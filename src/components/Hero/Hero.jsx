import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import {
  HeroContainer,
  AmbientGlow,
  BackgroundLayer,
  TitleContainer,
  Subtitle,
  MainTitle,
  BottleWrapper,
  BottleImage,
  GlassBadge,
  BadgeItem,
} from './Hero.styles';

import heroBg from '../../assets/images/hero-bg.jpg';
import heroBottle from '../../assets/images/nature-bg-1.png';

gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
  const containerRef = useRef(null);
  const bgRef = useRef(null);
  const titleRef = useRef(null);
  const bottleRef = useRef(null);
  const badgeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance Animation (Page Load)
      const introTl = gsap.timeline();
      introTl
        .from(bgRef.current, { scale: 1.2, duration: 2, ease: 'power3.out' })
        .from(titleRef.current, { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out' }, '-=1.5')
        .from(bottleRef.current, { y: 100, opacity: 0, scale: 0.8, duration: 1.4, ease: 'power4.out' }, '-=1')
        .from(badgeRef.current, { y: 30, opacity: 0, duration: 0.8 }, '-=0.5');

      // Scroll Parallax Timeline
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      scrollTl
        .to(bgRef.current, { y: '25%', scale: 1.05 }, 0)
        .to(titleRef.current, { y: '-120%', opacity: 0, scale: 0.9 }, 0)
        .to(bottleRef.current, { y: '50%', scale: 1.15, rotate: -6 }, 0)
        .to(badgeRef.current, { y: '80%', opacity: 0 }, 0);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <HeroContainer ref={containerRef}>
      <AmbientGlow />
      <BackgroundLayer ref={bgRef} bgImg={heroBg} />

      <TitleContainer ref={titleRef}>
        <Subtitle>Haute Parfumerie</Subtitle>
        <MainTitle>
          Fragrance That<br />
          <span>Tells Your Story</span>
        </MainTitle>
      </TitleContainer>

      <BottleWrapper ref={bottleRef}>
        <BottleImage src={heroBottle} alt="Essvia Luxury Perfume" />
      </BottleWrapper>

      <GlassBadge ref={badgeRef}>
        <BadgeItem>
          <h4>100% Organic</h4>
          <p>Natural Essence</p>
        </BadgeItem>
        <BadgeItem>
          <h4>24 Hours</h4>
          <p>Long Lasting</p>
        </BadgeItem>
        <BadgeItem>
          <h4>French Blend</h4>
          <p>Artisanal Craft</p>
        </BadgeItem>
      </GlassBadge>
    </HeroContainer>
  );
};