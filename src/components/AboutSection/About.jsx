import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import {
  AboutWrapper,
  ImageColumn,
  ImageBadge,
  TextColumn,
  HeaderTag,
  Title,
  Description,
  FeaturesGrid,
  FeatureCard,
} from './About.styles.js';

import aboutImg from '../../assets/images/model-about.jpg';

gsap.registerPlugin(ScrollTrigger);

export const About = () => {
  const wrapperRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current.children, {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <AboutWrapper ref={wrapperRef} id="about">
      <ImageColumn>
        <img src={aboutImg} alt="Essvia Parfumerie Art" />
        <ImageBadge>
          <span className="year">1998</span>
          <span className="label">Heritage of Elegance</span>
        </ImageBadge>
      </ImageColumn>

      <TextColumn ref={textRef}>
        <HeaderTag>The Essence of Essvia</HeaderTag>
        <Title>
          Crafting Timeless <span>Olfactory Art</span>
        </Title>
        <Description>
          Every fragrance we curate is an orchestration of rare botanicals and precision artistry. 
          Designed for those who seek to leave an indelible mark, Essvia blends French heritage 
          with modern luxury to create scents that linger in memory long after you leave.
        </Description>

        <FeaturesGrid>
          <FeatureCard>
            <div className="icon">✦</div>
            <h4>Pure Extracts</h4>
            <p>100% Rare Botanical Oils</p>
          </FeatureCard>
          <FeatureCard>
            <div className="icon">◈</div>
            <h4>24H Persistence</h4>
            <p>High-Concentration Extrait</p>
          </FeatureCard>
          <FeatureCard>
            <div className="icon">❖</div>
            <h4>Artisanal</h4>
            <p>Hand-poured in France</p>
          </FeatureCard>
        </FeaturesGrid>
      </TextColumn>
    </AboutWrapper>
  );
};

export default About ;