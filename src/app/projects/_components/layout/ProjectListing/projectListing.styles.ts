import styled from "styled-components";

import { Breakpoints } from "@/shared/types/breakpoints.types";

export const Container = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2rem;
  width: 100%;

  @media (min-width: ${Breakpoints.MOBILE}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2.5rem;
  }

  @media (min-width: ${Breakpoints.DESKTOP}) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 4rem;
  }
`;
