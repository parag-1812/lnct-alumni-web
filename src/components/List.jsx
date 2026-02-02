import styled from "styled-components";
import { categories } from "../data";
import ListItem from "../components/ListItem";

const Container = styled.section`
  padding: 40px 0 20px;
`;

const Heading = styled.h2`
  width: min(1200px, 92vw);
  margin: 0 auto 18px;
  font-size: clamp(24px, 3vw, 34px);
`;

const Wrapper = styled.div`
  width: min(1200px, 92vw);
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
`;

export default function List() {
  return (
    <Container>
      <Heading>Our Alumni From</Heading>
      <Wrapper>
        {categories.map(item => (
          <ListItem item={item} key={item.id} />
        ))}
      </Wrapper>
    </Container>
  );
}
