import React, { useState } from 'react';
import styled from 'styled-components';
import logoSvg from "../Header/HeaderLogo.svg";
import rightArrowSVG from "../../images/RightArrow.svg";
import { Link } from 'react-scroll';
import ParticlesBackground from '../ParticlesBackground/ParticlesBackground';


const HeaderDiv = styled.div`
  background: radial-gradient(circle, rgba(0, 0, 0, 1) 75%, rgba(19, 35, 102, 1) 96%);
  color: white;
  height: 54px;
  padding: 45px 0px;
  margin: 0;
  position: relative;
  z-index: 1000;
`;

const HeaderName = styled.h2`
  font-size: 1.25rem;
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
`;

const HeaderNav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 7vw;
  height: 100%;
  position: relative;
  z-index: 1;

  a {
    text-decoration: none;
    color: white;
  }
`;

const BurgerButton = styled.button`
  display: none;
  flex-direction: column;
  justify-content: space-around;
  width: 28px;
  height: 22px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 1001;

  span {
    width: 28px;
    height: 3px;
    background: white;
    border-radius: 2px;
    transition: all 0.3s ease;
    transform-origin: center;
  }

  span:nth-child(1) {
    transform: ${({ $isOpen }) => ($isOpen ? 'translateY(7.5px) rotate(45deg)' : 'none')};
  }

  span:nth-child(2) {
    opacity: ${({ $isOpen }) => ($isOpen ? '0' : '1')};
  }

  span:nth-child(3) {
    transform: ${({ $isOpen }) => ($isOpen ? 'translateY(-7.5px) rotate(-45deg)' : 'none')};
  }

  @media (max-width: 768px) {
    display: flex;
  }
`;

const HeaderUl = styled.ul`
  list-style: none;
  display: flex;
  align-items: center;
  gap: 13px;
  margin: 0;
  padding: 0;

  a {
    color: white;
    transition: 0.2s;
  }

  li > a:hover {
    color: lightgrey;
    font-size: 1.1rem;
    cursor: pointer;
  }

  @media (max-width: 768px) {
    display: ${({ $isOpen }) => ($isOpen ? 'flex' : 'none')};
    flex-direction: column;
    align-items: center;
    gap: 18px;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.96);
    padding: 24px 0;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45);
  }
`;

function Header({dataHeader}) {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    return (
        <HeaderDiv id="header">
            <ParticlesBackground id="tsparticles-header" />
            <HeaderNav>
                <a href={dataHeader.homeLink} onClick={closeMenu}>
                    <HeaderName>
                        <img src={logoSvg} alt="Logo" style={{ width: '36px' }} /> Mauricio Bautista
                    </HeaderName>
                </a>

                <BurgerButton
                    type="button"
                    aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={isOpen}
                    $isOpen={isOpen}
                    onClick={() => setIsOpen((prev) => !prev)}
                >
                    <span />
                    <span />
                    <span />
                </BurgerButton>

                <HeaderUl $isOpen={isOpen}>
                    <li><a href="#" onClick={closeMenu}>{dataHeader.aboutMe}</a></li>
                    <li>
                        <Link
                            activeClass="active"
                            to="MyWork"
                            spy={true}
                            smooth={true}
                            offset={50}
                            duration={500}
                            onClick={closeMenu}
                        >
                            {dataHeader.projects}
                        </Link>
                    </li>
                    <li>
                        <Link
                            activeClass="active"
                            to="skills"
                            spy={true}
                            smooth={true}
                            offset={50}
                            duration={500}
                            onClick={closeMenu}
                        >
                            {dataHeader.skills}
                        </Link>
                    </li>
                    <li>
                        <Link
                            activeClass="active"
                            to="skills"
                            spy={true}
                            smooth={true}
                            offset={50}
                            duration={500}
                            onClick={closeMenu}
                        >
                            {dataHeader.contact}<img src={rightArrowSVG} alt="Logo" style={{ width: '16px' }} />
                        </Link>
                    </li>
                </HeaderUl>
            </HeaderNav>
        </HeaderDiv>
    );
}

export default Header;
