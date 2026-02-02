import styled from "styled-components";
import { Link } from 'react-router-dom';

const Card = styled.div`
  height: 160px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border);
  border-radius: 16px;
  display: grid;
  place-items: center;
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(255, 255, 255, 0.25);
  }
`;

const Circle = styled.div`
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  display: grid;
  place-items: center;
`;

const Image = styled.img`
  height: 72px;
  width: 72px;
  border-radius: 50%;
  object-fit: cover;
`;

export default function ListItem({ item }) {
  return (
    <Link to={`find/${item.cat}`} style={{ textDecoration: "none" }}>
      <Card>
        <Circle>
          <Image src={item.img} alt={item.cat} />
        </Circle>
      </Card>
    </Link>
  );
}
