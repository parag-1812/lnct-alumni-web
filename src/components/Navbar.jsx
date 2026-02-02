import React from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Container = styled.div`
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(15, 21, 29, 0.88);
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
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  color: var(--text);
  letter-spacing: 0.4px;
`;

const Center = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 18px;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    justify-content: flex-start;
    width: 100%;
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

const NavButton = styled.button`
  color: var(--text);
  font-weight: 600;
  font-size: 15px;
  padding: 8px 12px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: transparent;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: rgba(255, 255, 255, 0.25);
    transform: translateY(-1px);
  }
`;

export default function Navbar() {
  const enrollmentNumber = localStorage.getItem('enrollmentNumber');

  const handleLogout = () => {
    localStorage.removeItem('enrollmentNumber');
    localStorage.removeItem('accessToken');
    window.location.href = '/';
  };

  const navigate = useNavigate();

  const getProfile = async () => {
    try {
      const stored = localStorage.getItem('enrollmentNumber');
      const res = await axios.get(
        `https://alumni-app-beryl.vercel.app/api/find?enrollment=${stored}`
      );
      const user = res.data.find(user => user.enrollmentNumber === stored);
      navigate(`/profile/${user._id}`);
    } catch (err) {
      console.error(err);
    }
  };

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
          {enrollmentNumber ? (
            <>
              <NavButton onClick={getProfile}>{enrollmentNumber}</NavButton>
              <NavButton onClick={handleLogout}>Logout</NavButton>
            </>
          ) : (
            <NavLink href="/login">Login as Alumni</NavLink>
          )}
        </Center>
      </Wrapper>
    </Container>
  );
}
