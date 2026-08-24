import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ReviewsSection, Grid, ReviewCard } from './Reviews.styles';
import perfume2 from '../../assets/images/perfume-3.png';
gsap.registerPlugin(ScrollTrigger);

export const Reviews = () => {
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(gridRef.current.children, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <ReviewsSection id="reviews">
      <h2>REFLECTIONS OF SATISFACTION</h2>
      <Grid ref={gridRef}>
        <ReviewCard>
          <p>"The scent duration is phenomenal. Easily gets me through a full day of meetings."</p>
          <div className="user">
            <img src={perfume2} alt="User" />
            <h4>Sarah K.</h4>
          </div>
        </ReviewCard>
        <ReviewCard>
          <p>"Packaging and presentation feel extremely premium. The notes blend seamlessly."</p>
          <div className="user">
            <img src={perfume2} alt="User" />
            <h4>Alex M.</h4>
          </div>
        </ReviewCard>
        <ReviewCard>
          <p>"Aura Bloom has officially become my signature fragrance. Absolute masterpiece!"</p>
          <div className="user">
            <img src={perfume2} alt="User" />
            <h4>Elena R.</h4>
          </div>
        </ReviewCard>
      </Grid>
    </ReviewsSection>
  );
};