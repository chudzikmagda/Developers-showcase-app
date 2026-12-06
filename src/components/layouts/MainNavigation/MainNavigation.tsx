"use client";

import { usePathname } from "next/navigation";
import { type JSX, useEffect, useState } from "react";
import styled from "styled-components";

import HamburgerIcon from "./components/HamburgerIcon";
import Menu from "./components/Menu";
import SocialMediaMenu from "../../ui/SocialMediaMenu/SocialMediaMenu";

interface StyledActiveProps {
  $isActive: boolean;
}

const Overlay = styled.div<StyledActiveProps>`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100dvh;
  background-color: rgba(var(--secondary-color-rgb), 0.8);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  opacity: ${({ $isActive }) => ($isActive ? 1 : 0)};
  visibility: ${({ $isActive }) => ($isActive ? "visible" : "hidden")};
  pointer-events: ${({ $isActive }) => ($isActive ? "auto" : "none")};
  transition:
    opacity 0.4s ease,
    visibility 0.4s ease;
  z-index: 40;
`;

const MenuContainer = styled.nav<StyledActiveProps>`
  position: fixed;
  top: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  width: 100%;
  height: 100dvh;
  transform: translateX(${({ $isActive }) => ($isActive ? "0" : "100%")});
  visibility: ${({ $isActive }) => ($isActive ? "visible" : "hidden")};
  pointer-events: none;
  transition:
    transform 0.3s ease-out,
    visibility 0.3s ease-out;
  z-index: 50;

  a {
    pointer-events: auto;
  }
`;

const MainNavigation = (): JSX.Element => {
  const pathname = usePathname();
  const [isActive, setIsActive] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (isActive) {
      setIsActive(false);
    }
  }

  const toggleMenu = (): void => setIsActive((prev) => !prev);
  const closeMenu = (): void => setIsActive(false);

  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") closeMenu();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isActive]);

  return (
    <>
      <HamburgerIcon active={isActive} onClick={toggleMenu} />
      <Overlay $isActive={isActive} onClick={closeMenu} aria-hidden="true" />
      <MenuContainer
        $isActive={isActive}
        aria-hidden={!isActive}
        inert={!isActive}
      >
        <Menu onMenuItemClick={closeMenu} />
        <SocialMediaMenu />
      </MenuContainer>
    </>
  );
};

export default MainNavigation;
