import styled from "styled-components";

const Container = styled.footer`
  padding: 28px 0 40px;
  background: rgba(15, 21, 29, 0.9);
  border-top: 1px solid var(--border);
`;

const Wrapper = styled.div`
  width: min(1200px, 92vw);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const Note = styled.p`
  color: var(--muted);
  margin: 0;
  font-size: 14px;
`;

const SocialRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
`;

const SocialLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--text);
  text-decoration: none;
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid var(--border);
  transition: all 0.2s ease;

  &:hover {
    border-color: rgba(255, 255, 255, 0.25);
    transform: translateY(-1px);
  }
`;

const ImageL = styled.img`
  height: 18px;
  width: 18px;
`;

const ImageI = styled.img`
  height: 18px;
  width: 18px;
`;

const ImageG = styled.img`
  height: 18px;
  width: 18px;
`;

const Copyright = styled.p`
  margin: 0;
  color: var(--muted);
  font-size: 14px;
`;

export default function Footer() {
  return (
    <Container>
      <Wrapper>
        <Note>
          Note: This is not an official website, it is built to help our juniors.
        </Note>
        <SocialRow>
          <SocialLink
            href="https://www.linkedin.com/in/paraggupta7023/"
            rel="noreferrer"
            target="_blank"
          >
            <ImageL src="../Image/linkedin.png" />
            <span>@paraggupta7023</span>
          </SocialLink>

          <SocialLink
            href="https://www.instagram.com/gupta_parag_18/?hl=en"
            rel="noreferrer"
            target="_blank"
          >
            <ImageI src="../Image/instagram.png" />
            <span>@gupta_parag_18</span>
          </SocialLink>

          <SocialLink
            href="https://github.com/parag-1812"
            rel="noreferrer"
            target="_blank"
          >
            <ImageG src="../Image/github.png" />
            <span>@parag-1812</span>
          </SocialLink>

          <Copyright>Copyright @Parag Gupta</Copyright>
        </SocialRow>
      </Wrapper>
    </Container>
  );
}
