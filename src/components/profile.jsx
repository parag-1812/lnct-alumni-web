import styled from "styled-components";
import { Link } from 'react-router-dom';

const Card = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: transform 0.2s ease, border-color 0.2s ease;
  min-height: 260px;

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(255, 255, 255, 0.25);
  }
`;

const Avatar = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(255, 255, 255, 0.2);
`;

const Name = styled.div`
  font-weight: 700;
  font-size: 16px;
`;

const Meta = styled.div`
  color: var(--muted);
  font-size: 13px;
`;

const Company = styled.div`
  font-weight: 600;
  margin-top: auto;
`;

export default function Profile({ item }) {
  return (
    <Link
      to={`/profile/${item._id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <Card>
        <Avatar src={item.profilePic} alt={item.fullName} />
        <Name>{item.fullName}</Name>
        <Meta>{item.college} · {item.branch}</Meta>
        <Meta>Batch {item.passingYear}</Meta>
        <Company>{item.company}</Company>
      </Card>
    </Link>
  );
}
