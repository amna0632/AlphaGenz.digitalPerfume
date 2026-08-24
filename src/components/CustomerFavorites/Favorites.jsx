import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

import perfume1 from '../../assets/images/perfume-1.png';
import perfume2 from '../../assets/images/perfume-2.png';
import perfume3 from '../../assets/images/perfume-3.png';

import {
  HorizontalSection,
  SectionHeader,
  PinContainer,
  Track,
  Card,
  ImageWrapper,
  CardTag,
  CardDetails,
  CardFooter,
  ActionButton,
} from './Favorites.styles';

gsap.registerPlugin(ScrollTrigger);

export const Favorites = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const scrollWidth = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -scrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1.2,
          end: () => `+=${track.scrollWidth}`,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const products = [
    { id: 1, name: 'Aura Bloom', volume: '100 ML / 3.4 FL. OZ.', price: '$120.00', tag: 'Best Seller', img: perfume1 },
    { id: 2, name: 'Emerald Noir', volume: '100 ML / 3.4 FL. OZ.', price: '$145.00', tag: 'Limited', img: perfume2 },
    { id: 3, name: 'Velvet Mist', volume: '100 ML / 3.4 FL. OZ.', price: '$130.00', tag: 'New Arrival', img: perfume3 },
    { id: 4, name: 'Oud Supreme', volume: '100 ML / 3.4 FL. OZ.', price: '$180.00', tag: 'Exclusive', img: perfume1 },
  ];

  return (
    <HorizontalSection ref={sectionRef}>
      <SectionHeader>
        <span>Curated Selection</span>
        <h2>Customer <span>Favorites</span></h2>
      </SectionHeader>

      <PinContainer>
        <Track ref={trackRef}>
          {products.map((item) => (
            <Card key={item.id}>
              <CardTag>{item.tag}</CardTag>
              <ImageWrapper>
                <img src={item.img} alt={item.name} />
              </ImageWrapper>
              <CardDetails>
                <span className="volume">{item.volume}</span>
                <h3>{item.name}</h3>
                <CardFooter>
                  <span className="price">{item.price}</span>
                  <ActionButton>Discover</ActionButton>
                </CardFooter>
              </CardDetails>
            </Card>
          ))}
        </Track>
      </PinContainer>
    </HorizontalSection>
  );
};