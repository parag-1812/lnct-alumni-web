import styled from "styled-components";
import Profile from "./profile";

const Container = styled.div`
  width: min(1200px, 92vw);
  margin: 0 auto;
  padding: 20px 0 40px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 18px;
`;

const EmptyState = styled.div`
  width: min(1200px, 92vw);
  margin: 0 auto;
  padding: 30px 0 50px;
  color: var(--muted);
`;

export default function ProfileAll({ profiles = [], loading = false, emptyMessage = "No profiles found." }) {
  if (loading) {
    return <EmptyState>Loading profiles...</EmptyState>;
  }

  if (!profiles || profiles.length === 0) {
    return <EmptyState>{emptyMessage}</EmptyState>;
  }

  return (
    <Container>
      {profiles.map(item => (
        <Profile item={item} key={item._id} />
      ))}
    </Container>
  );
}
