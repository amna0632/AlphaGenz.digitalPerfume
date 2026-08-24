import styled, { keyframes } from 'styled-components';

const floatAnim = keyframes`
  0% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-18px) rotate(2deg); }
  100% { transform: translateY(0px) rotate(0deg); }
`;

const pulseGlow = keyframes`
  0%, 100% { opacity: 0.35; transform: scale(1); }
  50% { opacity: 0.75; transform: scale(1.18); }
`;

export const HeroContainer = styled.section`
  position: relative;
  min-height: 100vh;
  width: 100%;
  overflow: hidden;
  background: #050806;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
`;

export const AmbientGlow = styled.div`
  position: absolute;
  width: clamp(300px, 60vw, 650px);
  height: clamp(300px, 60vw, 650px);
  background: radial-gradient(circle, rgba(74, 124, 89, 0.35) 0%, rgba(5, 8, 6, 0) 70%);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2;
  pointer-events: none;
  animation: ${pulseGlow} 6s ease-in-out infinite;
`;

export const BackgroundLayer = styled.div`
  position: absolute;
  top: -10%;
  left: -5%;
  width: 110%;
  height: 120%;
  background: url(${(props) => props.bgImg}) center/cover no-repeat;
  filter: brightness(0.3) contrast(1.2);
  z-index: 1;
  will-change: transform;
`;

export const TitleContainer = styled.div`
  position: absolute;
  z-index: 3;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;
  width: 90%;
  max-width: 1100px;
  padding: 0 1rem;
`;

export const Subtitle = styled.span`
  color: #4a7c59;
  font-size: clamp(0.7rem, 2vw, 0.95rem);
  letter-spacing: clamp(2px, 0.8vw, 6px);
  text-transform: uppercase;
  font-weight: 600;
  line-height: 1.4;
`;

export const MainTitle = styled.h1`
  font-size: clamp(2.2rem, 6.5vw, 5.8rem);
  color: #f4f7f5;
  text-transform: uppercase;
  font-family: 'Cinzel', serif;
  letter-spacing: clamp(2px, 1vw, 8px);
  line-height: 1.15;
  text-shadow: 0 10px 30px rgba(0, 0, 0, 0.9);
  word-wrap: break-word;

  span {
    background: linear-gradient(180deg, #ffffff 0%, #8fa89b 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @media (max-width: 480px) {
    font-size: 2rem;
    letter-spacing: 2px;
  }
`;

export const BottleWrapper = styled.div`
  position: absolute;
  z-index: 4;
  display: flex;
  justify-content: center;
  align-items: center;
  animation: ${floatAnim} 6s ease-in-out infinite;
`;

export const BottleImage = styled.img`
  width: clamp(280px, 32vw, 460px);
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 30px 50px rgba(0, 0, 0, 0.95)) drop-shadow(0 0 30px rgba(74, 124, 89, 0.4));
  transition: width 0.3s ease;

  @media (max-width: 768px) {
    width: 280px;
  }

  @media (max-width: 480px) {
    width: 230px;
  }
`;

export const GlassBadge = styled.div`
  position: absolute;
  bottom: 2rem;
  z-index: 5;
  display: flex;
  gap: clamp(1.5rem, 3vw, 3rem);
  padding: 0.8rem 2rem;
  background: rgba(17, 22, 19, 0.6);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 40px;
  max-width: 90%;
  overflow-x: auto;

  @media (max-width: 600px) {
    bottom: 1.2rem;
    gap: 1.2rem;
    padding: 0.6rem 1.2rem;
    border-radius: 20px;
  }
`;

export const BadgeItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  white-space: nowrap;

  h4 {
    color: #e5ece9;
    font-size: clamp(0.8rem, 1.5vw, 1rem);
    font-weight: 700;
  }

  p {
    color: #6c8577;
    font-size: clamp(0.65rem, 1vw, 0.75rem);
    letter-spacing: 1px;
    text-transform: uppercase;
  }
`;