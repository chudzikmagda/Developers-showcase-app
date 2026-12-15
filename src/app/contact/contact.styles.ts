import styled from "styled-components";

import { Breakpoints } from "@/shared/types/breakpoints.types";

export const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  box-sizing: border-box;
  min-height: 100vh;
  min-height: 100dvh;
  padding: var(--navbar-height) var(--basic-spacer) 1rem;
  background-color: var(--secondary-color);

  @media (min-width: ${Breakpoints.MOBILE}) {
    padding: var(--navbar-height) var(--basic-spacer) 3rem;
  }
`;

export const H1Heading = styled.h1`
  margin-bottom: 1rem;
  font-size: clamp(1.25rem, 1.5rem + 2vw, calc(3rem + 2vmin));
  line-height: 1.3;
  color: var(--primary-text-color);

  @media (min-width: ${Breakpoints.MOBILE}) {
    margin-bottom: 2rem;
  }
`;
