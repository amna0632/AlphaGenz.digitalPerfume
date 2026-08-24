import styled from 'styled-components';

export const AboutWrapper = styled.section`
  position: relative;
  min-height: 100vh;
  background-color: #050806;
  color: #e5ece9;
  padding: 8rem 8vw;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5rem;
  overflow: hidden;

  /* Ambient Glow Background */
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 10%;
    transform: translateY(-50%);
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, rgba(74, 124, 89, 0.12) 0%, transparent 70%);
    pointer-events: none;
    z-index: 1;
  }

  @media (max-width: 968px) {
    flex-direction: column;
    padding: 5rem 6vw;
  }
`;

export const ImageColumn = styled.div`
  flex: 1;
  height: 75vh;
  position: sticky;
  top: 12vh;
  border-radius: 28px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.8);
  z-index: 2;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 60%, rgba(5, 8, 6, 0.7) 100%);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: brightness(0.85) contrast(1.1);
    transition: transform 0.8s cubic-bezier(0.165, 0.84, 0.44, 1);
  }

  &:hover img {
    transform: scale(1.05);
  }
`;

export const ImageBadge = styled.div`
  position: absolute;
  bottom: 2rem;
  left: 2rem;
  z-index: 3;
  padding: 1rem 1.8rem;
  background: rgba(13, 19, 16, 0.6);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  display: flex;
  flex-direction: column;

  .year {
    font-family: 'Cinzel', serif;
    font-size: 1.8rem;
    font-weight: 700;
    color: #ffffff;
    letter-spacing: 2px;
  }

  .label {
    font-size: 0.75rem;
    color: #8fa89b;
    text-transform: uppercase;
    letter-spacing: 2px;
  }
`;

export const TextColumn = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.8rem;
  z-index: 2;
`;

export const HeaderTag = styled.span`
  color: #4a7c59;
  font-size: 0.85rem;
  letter-spacing: 5px;
  text-transform: uppercase;
  font-weight: 600;
`;

export const Title = styled.h2`
  font-size: 3.5rem;
  font-family: 'Cinzel', serif;
  letter-spacing: 3px;
  line-height: 1.15;
  color: #ffffff;

  span {
    background: linear-gradient(180deg, #ffffff 0%, #8fa89b 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

export const Description = styled.p`
  font-size: 1.05rem;
  line-height: 1.85;
  color: #9ab0a4;
  font-weight: 300;
  letter-spacing: 0.5px;
`;

export const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.2rem;
  margin-top: 1.5rem;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const FeatureCard = styled.div`
  background: linear-gradient(145deg, rgba(20, 27, 22, 0.5) 0%, rgba(10, 14, 11, 0.8) 100%);
  backdrop-filter: blur(10px);
  padding: 1.5rem 1.2rem;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  text-align: center;
  transition: all 0.4s ease;

  &:hover {
    transform: translateY(-8px);
    border-color: rgba(74, 124, 89, 0.4);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.5), 0 0 15px rgba(74, 124, 89, 0.15);

    .icon {
      color: #ffffff;
      transform: scale(1.2);
    }
  }

  .icon {
    font-size: 1.2rem;
    color: #4a7c59;
    margin-bottom: 0.6rem;
    transition: transform 0.3s ease, color 0.3s ease;
  }

  h4 {
    font-size: 0.95rem;
    color: #f4f7f5;
    font-weight: 600;
    margin-bottom: 0.3rem;
  }

  p {
    font-size: 0.75rem;
    color: #6c8577;
    letter-spacing: 1px;
  }
`;