import styled from 'styled-components';

export const ReviewsSection = styled.section`
  padding: 8rem 8vw;
  background-color: #070a08;
  color: #ffffff;

  h2 {
    font-size: 2.5rem;
    font-family: 'Cinzel', serif;
    text-align: center;
    margin-bottom: 4rem;
    letter-spacing: 2px;
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
`;

export const ReviewCard = styled.div`
  background: #111613;
  padding: 2rem;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  will-change: transform, opacity;

  p {
    color: #a3b8ad;
    font-size: 0.95rem;
    line-height: 1.6;
    margin-bottom: 1.5rem;
    font-style: italic;
  }

  .user {
    display: flex;
    align-items: center;
    gap: 1rem;

    img {
      width: 45px;
      height: 45px;
      border-radius: 50%;
      object-fit: cover;
    }

    h4 {
      font-size: 1rem;
      color: #e5ece9;
    }
  }
`;