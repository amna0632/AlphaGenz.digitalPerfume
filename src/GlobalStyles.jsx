import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    /* Smooth scrolling enabled */
    scroll-behavior: smooth !important;
  }

  
  /* Hide scrollbar for Chrome, Safari and Opera */
html::-webkit-scrollbar,
body::-webkit-scrollbar {
  display: none;
}

/* Hide scrollbar for IE, Edge and Firefox */
html, body {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}

  body {
    background-color: #03070c !important; 
    color: #ffffff;
    /* Extra scrollbar jumpiness aur layout shift ko rokne ke liye */
    text-rendering: optimizeSpeed;
    -webkit-font-smoothing: antialiased;
  }
`;

export default GlobalStyles;