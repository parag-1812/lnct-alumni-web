import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(15, 21, 29, 0.9);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
`;

const Wrapper = styled.div`
  width: min(1200px, 92vw);
  margin: 0 auto;
  padding: 14px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Image = styled.img`
  height: 48px;
  width: auto;
`;

const Brand = styled.span`
  margin-left: 6px;
  font-size: 22px;
  font-weight: 700;
  font-family: var(--font-display);
  color: var(--text);
  letter-spacing: 0.4px;
`;

const Center = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    width: 100%;
    justify-content: flex-start;
  }
`;

const NavLink = styled.a`
  color: var(--text);
  text-decoration: none;
  font-weight: 600;
  font-size: 15px;
  padding: 8px 12px;
  border-radius: 999px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    transform: translateY(-1px);
  }
`;

export default function Navbar() {
  return (
    <Container>
      <Wrapper>
        <Left>
          <a href="/">
            <Image src="../Image/LNCT-Logo.png" alt="LNCT" />
          </a>
          <Brand>Alumni Connect</Brand>
        </Left>

        <Center>
          <NavLink href="/find">Find Alumni</NavLink>
          <NavLink href="/login">Login as Alumni</NavLink>
        </Center>
      </Wrapper>
    </Container>
  );
}
