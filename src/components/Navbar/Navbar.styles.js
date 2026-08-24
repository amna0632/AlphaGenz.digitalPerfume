import styled from 'styled-components';

export const Nav = styled.nav`
  position: fixed;
  top: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  width: 90%;
  max-width: 1200px;
  padding: 1rem 2.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 1000;
  
  background: rgba(13, 19, 16, 0.75);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 50px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);

  @media (max-width: 850px) {
    padding: 0.8rem 1.5rem;

    .desktop-btn {
      display: none;
    }
  }
`;

export const Logo = styled.a`
  font-family: 'Cinzel', serif;
  font-size: 1.6rem;
  font-weight: 700;
  color: #ffffff;
  text-decoration: none;
  letter-spacing: 4px;
  text-transform: uppercase;
  position: relative;
  z-index: 1002;

  span {
    color: #4a7c59;
  }
`;

export const NavLinks = styled.ul`
  display: flex;
  gap: 2rem;
  list-style: none;
  align-items: center;

  a {
    position: relative;
    color: #a3b8ad;
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    letter-spacing: 1px;
    padding: 0.4rem 0;
    transition: color 0.3s ease;

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      width: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, #4a7c59, transparent);
      transition: width 0.3s ease, left 0.3s ease;
      border-radius: 2px;
    }

    &:hover {
      color: #ffffff;

      &::after {
        width: 100%;
        left: 0;
      }
    }
  }

  @media (max-width: 850px) {
    display: none;
  }
`;

export const NavCTA = styled.button`
  background: linear-gradient(135deg, #1b2e22 0%, #0d1711 100%);
  color: #e5ece9;
  border: 1px solid rgba(74, 124, 89, 0.5);
  padding: 0.6rem 1.4rem;
  border-radius: 30px;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #4a7c59;
    color: #ffffff;
    box-shadow: 0 0 15px rgba(74, 124, 89, 0.5);
    transform: translateY(-2px);
  }
`;

export const Hamburger = styled.div`
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  z-index: 1002;

  span {
    width: 25px;
    height: 2px;
    background-color: #ffffff;
    transition: all 0.3s ease;
    border-radius: 2px;

    &:nth-child(1) {
      transform: ${({ isOpen }) => isOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'};
    }
    &:nth-child(2) {
      opacity: ${({ isOpen }) => isOpen ? '0' : '1'};
    }
    &:nth-child(3) {
      transform: ${({ isOpen }) => isOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none'};
    }
  }

  @media (max-width: 850px) {
    display: flex;
  }
`;

export const MobileMenu = styled.div`
  display: none;

  @media (max-width: 850px) {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2rem;
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(5, 8, 6, 0.95);
    backdrop-filter: blur(20px);
    z-index: 1001;
    transform: ${({ isOpen }) => (isOpen ? 'translateY(0)' : 'translateY(-100%)')};
    opacity: ${({ isOpen }) => (isOpen ? '1' : '0')};
    transition: all 0.4s ease-in-out;
    pointer-events: ${({ isOpen }) => (isOpen ? 'all' : 'none')};

    ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.8rem;

      a {
        color: #e5ece9;
        font-size: 1.3rem;
        text-decoration: none;
        letter-spacing: 2px;
        transition: color 0.3s ease;

        &:hover {
          color: #4a7c59;
        }
      }
    }
  }
`;