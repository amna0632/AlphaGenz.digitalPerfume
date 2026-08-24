import styled, { keyframes } from 'styled-components';

const shimmerGradient = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const pulseGlow = keyframes`
  0%, 100% { filter: drop-shadow(0 0 15px rgba(230, 184, 0, 0.4)) drop-shadow(0 0 35px rgba(0, 230, 153, 0.2)); }
  50% { filter: drop-shadow(0 0 25px rgba(230, 184, 0, 0.7)) drop-shadow(0 0 50px rgba(0, 230, 153, 0.5)); }
`;

export const FooterContainer = styled.footer`
  position: relative;
  background: #040706;
  padding: 6rem 8vw 3rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  color: #c0d1c7;
  overflow: hidden;

  /* Vibrant Top Aura Glow */
  &::before {
    content: '';
    position: absolute;
    top: -150px;
    left: 50%;
    transform: translateX(-50%);
    width: 600px;
    height: 300px;
    background: radial-gradient(circle, rgba(230, 184, 0, 0.15) 0%, rgba(0, 230, 153, 0.08) 50%, transparent 80%);
    pointer-events: none;
  }
`;

export const NewsletterBox = styled.div`
  position: relative;
  background: linear-gradient(135deg, rgba(20, 28, 25, 0.7) 0%, rgba(8, 12, 10, 0.9) 100%);
  backdrop-filter: blur(16px);
  padding: 4.5rem 2rem;
  border-radius: 28px;
  text-align: center;
  margin-bottom: 5rem;
  border: 1px solid rgba(230, 184, 0, 0.3);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.9), 0 0 30px rgba(0, 230, 153, 0.08);

  .subtitle {
    color: #e6b800;
    font-size: 0.85rem;
    letter-spacing: 5px;
    text-transform: uppercase;
    font-weight: 700;
  }

  h3 {
    font-size: 3rem;
    color: #ffffff;
    font-family: 'Cinzel', serif;
    margin: 0.8rem 0 2rem;
    letter-spacing: 2px;

    span {
      background: linear-gradient(90deg, #f39c12, #00e699);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  @media (max-width: 768px) {
    h3 { font-size: 2rem; }
  }
`;

export const InputGroup = styled.form`
  display: flex;
  justify-content: center;
  max-width: 540px;
  margin: 0 auto;
  position: relative;

  input {
    width: 100%;
    padding: 1.2rem 2rem;
    border-radius: 50px;
    border: 1px solid rgba(255, 255, 255, 0.15);
    outline: none;
    background: rgba(3, 5, 4, 0.9);
    color: #fff;
    font-size: 1rem;
    transition: all 0.3s ease;

    &:focus {
      border-color: #e6b800;
      box-shadow: 0 0 20px rgba(230, 184, 0, 0.3);
    }
  }

  button {
    position: absolute;
    right: 6px;
    top: 6px;
    bottom: 6px;
    padding: 0 2.2rem;
    border-radius: 40px;
    border: none;
    background: linear-gradient(135deg, #e6b800 0%, #00e699 100%);
    color: #040706;
    cursor: pointer;
    font-weight: 800;
    letter-spacing: 1px;
    text-transform: uppercase;
    transition: all 0.3s ease;

    &:hover {
      box-shadow: 0 0 25px rgba(0, 230, 153, 0.6);
      transform: scale(1.03);
    }
  }
`;

export const FooterMain = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding-bottom: 4rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 3rem;
  }
`;

export const BrandInfo = styled.div`
  h1 {
    font-family: 'Cinzel', serif;
    font-size: 2.5rem;
    color: #ffffff;
    letter-spacing: 4px;
  }

  p {
    font-size: 0.9rem;
    color: #8da498;
    margin-top: 0.6rem;
    max-width: 320px;
    line-height: 1.7;
  }
`;

export const FooterLinksGroup = styled.div`
  display: flex;
  gap: 5rem;

  ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 1rem;

    li a {
      color: #a3b8ad;
      text-decoration: none;
      font-size: 0.9rem;
      transition: all 0.3s ease;

      &:hover {
        color: #e6b800;
        padding-left: 4px;
      }
    }
  }
`;

export const FooterBottom = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  padding-top: 2.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);

  p {
    font-size: 0.85rem;
    color: #657d70;
  }
`;

export const AnimatedWatermarkBanner = styled.a`
  width: 100%;
  text-align: center;
  padding: 1rem 0;
  text-decoration: none;
  font-family: 'Cinzel', serif;
  font-size: clamp(1.2rem, 5vw, 3.8rem);
  font-weight: 900;
  letter-spacing: clamp(1px, 1.2vw, 6px);
  text-transform: uppercase;
  white-space: normal;
  word-break: break-word;
  display: block;
  background: linear-gradient(
    270deg,
    #51fcb2 0%,
    #ffffff 25%,
    #00e699 50%,
    #f39c12 75%,
    rgba(222, 220, 215, 0.46) 100%
  );
  background-size: 300% 300%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${shimmerGradient} 6s ease infinite, ${pulseGlow} 4s ease-in-out infinite;
  transition: transform 0.4s ease;

  &:hover {
    transform: scale(1.02);
  }

  @media (max-width: 480px) {
    font-size: 1.1rem;
    letter-spacing: 1px;
    padding: 0.5rem 0;
  }
`;