import styled from 'styled-components';

export const OffersSection = styled.section`
  padding: 8rem 8vw;
  background-color: #050806;
  position: relative;
  overflow: hidden;

  /* Ambient Radial Light Background */
  &::before {
    content: '';
    position: absolute;
    bottom: -10%;
    right: -5%;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(74, 124, 89, 0.12) 0%, transparent 70%);
    pointer-events: none;
  }
`;

export const HeaderBox = styled.div`
  text-align: center;
  margin-bottom: 4.5rem;

  .subtitle {
    color: #4a7c59;
    font-size: 0.85rem;
    letter-spacing: 5px;
    text-transform: uppercase;
    font-weight: 600;
  }

  h2 {
    font-size: 3.2rem;
    font-family: 'Cinzel', serif;
    color: #f4f7f5;
    letter-spacing: 4px;
    margin-top: 0.5rem;
    text-transform: uppercase;

    span {
      background: linear-gradient(180deg, #ffffff 0%, #8fa89b 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  @media (max-width: 768px) {
    h2 { font-size: 2.2rem; }
  }
`;

export const CardsWrapper = styled.div`
  display: flex;
  gap: 3.5rem;

  @media (max-width: 850px) {
    flex-direction: column;
  }
`;

export const OfferCard = styled.div`
  flex: 1;
  height: 520px;
  background: #0d120f;
  border-radius: 24px;
  overflow: hidden;
  position: relative;
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.7);
  transition: all 0.5s cubic-bezier(0.165, 0.84, 0.44, 1);

  /* Vignette Overlay for Image readability */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(5, 8, 6, 0.1) 0%, rgba(5, 8, 6, 0.95) 100%);
    z-index: 2;
    transition: opacity 0.4s ease;
  }

  &:hover {
    transform: translateY(-12px);
    border-color: rgba(74, 124, 89, 0.4);
    box-shadow: 0 35px 70px rgba(0, 0, 0, 0.9), 0 0 25px rgba(74, 124, 89, 0.15);

    img {
      transform: scale(1.1);
      filter: brightness(0.65);
    }
  }

  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: brightness(0.5);
    z-index: 1;
    transition: transform 0.7s cubic-bezier(0.165, 0.84, 0.44, 1), filter 0.5s ease;
  }
`;

export const DiscountBadge = styled.div`
  position: absolute;
  top: 2rem;
  left: 2rem;
  z-index: 3;
  background: rgba(74, 124, 89, 0.25);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(74, 124, 89, 0.4);
  color: #a3b8ad;
  padding: 0.5rem 1.2rem;
  border-radius: 30px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
`;

export const CardContent = styled.div`
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;

  h3 {
    font-family: 'Cinzel', serif;
    font-size: 2rem;
    color: #ffffff;
    letter-spacing: 2px;
  }

  .price-box {
    display: flex;
    align-items: center;
    gap: 1rem;

    .original {
      text-decoration: line-through;
      color: #6c8577;
      font-size: 1.1rem;
    }

    .discounted {
      color: #8fa89b;
      font-size: 1.5rem;
      font-weight: 700;
    }
  }
`;

export const ClaimButton = styled.button`
  margin-top: 0.8rem;
  width: fit-content;
  background: transparent;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  padding: 0.7rem 1.6rem;
  border-radius: 30px;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  cursor: pointer;
  text-transform: uppercase;
  transition: all 0.3s ease;

  &:hover {
    background: #4a7c59;
    border-color: #4a7c59;
    box-shadow: 0 0 20px rgba(74, 124, 89, 0.4);
  }
`;