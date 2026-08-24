import styled, { keyframes } from 'styled-components';

const subtleGlow = keyframes`
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.7; }
`;

export const HorizontalSection = styled.section`
  position: relative;
  overflow: hidden;
  background-color: #050806;
  color: #ffffff;
  padding: 4rem 0;

  &::before {
    content: '';
    position: absolute;
    top: 20%;
    left: -10%;
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, rgba(74, 124, 89, 0.15) 0%, transparent 70%);
    pointer-events: none;
    animation: ${subtleGlow} 8s ease-in-out infinite;
  }
`;

export const SectionHeader = styled.div`
  position: absolute;
  top: 3rem;
  left: 8vw;
  z-index: 10;

  span {
    color: #4a7c59;
    font-size: 0.85rem;
    letter-spacing: 5px;
    text-transform: uppercase;
    font-weight: 600;
  }

  h2 {
    font-family: 'Cinzel', serif;
    font-size: 2.8rem;
    color: #f4f7f5;
    letter-spacing: 3px;
    margin-top: 0.3rem;
  }
`;

export const PinContainer = styled.div`
  height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
`;

export const Track = styled.div`
  display: flex;
  gap: 3.5rem;
  padding-left: 8vw;
  padding-right: 8vw;
  will-change: transform;
`;

export const Card = styled.div`
  position: relative;
  min-width: 360px;
  height: 540px;
  background: linear-gradient(145deg, rgba(20, 27, 22, 0.6) 0%, rgba(10, 14, 11, 0.9) 100%);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: 24px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.07);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6);
  transition: all 0.5s cubic-bezier(0.165, 0.84, 0.44, 1);
  overflow: hidden;

  /* Subtle Card Light Effect */
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.05), transparent);
    transition: left 0.7s ease;
  }

  &:hover {
    transform: translateY(-16px) scale(1.02);
    border-color: rgba(74, 124, 89, 0.5);
    box-shadow: 0 40px 80px rgba(0, 0, 0, 0.8), 0 0 25px rgba(74, 124, 89, 0.2);

    &::after {
      left: 100%;
    }

    img {
      transform: scale(1.08) rotate(-2deg);
    }
  }
`;

export const ImageWrapper = styled.div`
  width: 100%;
  height: 330px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  border-radius: 16px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.03) 0%, transparent 70%);

  img {
    max-width: 85%;
    max-height: 85%;
    object-fit: contain;
    filter: drop-shadow(0 20px 30px rgba(0, 0, 0, 0.7));
    transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
  }
`;

export const CardTag = styled.span`
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: rgba(74, 124, 89, 0.2);
  color: #8fa89b;
  border: 1px solid rgba(74, 124, 89, 0.3);
  font-size: 0.7rem;
  letter-spacing: 2px;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  text-transform: uppercase;
`;

export const CardDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  h3 {
    font-family: 'Cinzel', serif;
    font-size: 1.35rem;
    color: #f4f7f5;
    font-weight: 600;
    letter-spacing: 1px;
  }
`;

export const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.8rem;

  .price {
    font-size: 1.2rem;
    font-weight: 700;
    color: #8fa89b;
  }
`;

export const ActionButton = styled.button`
  background: transparent;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 0.6rem 1.2rem;
  border-radius: 30px;
  font-size: 0.8rem;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #4a7c59;
    border-color: #4a7c59;
    box-shadow: 0 0 15px rgba(74, 124, 89, 0.4);
  }
`;