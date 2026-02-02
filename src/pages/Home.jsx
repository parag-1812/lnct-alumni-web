import styled from "styled-components";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Batch from "../components/Batch";
import List from "../components/List";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

const Container1 = styled.div``;

const Hero = styled.section`
  padding: 60px 0 40px;
`;

const HeroWrap = styled.div`
  width: min(1200px, 92vw);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 36px;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const HeroLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 22px;
`;

const HeroTitle = styled.h1`
  font-family: var(--font-display);
  font-size: clamp(32px, 4vw, 52px);
  margin: 0;
  color: var(--text);
`;

const HeroSubtitle = styled.p`
  margin: 0;
  color: var(--muted);
  font-size: 18px;
  line-height: 1.6;
`;

const HeroActions = styled.div`
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
`;

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  padding: 16px;
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border);
`;

const StatValue = styled.div`
  font-size: 20px;
  font-weight: 700;
`;

const StatLabel = styled.div`
  color: var(--muted);
  font-size: 13px;
`;

const HeroCard = styled.div`
  padding: 28px;
  border-radius: var(--radius-lg);
  background: linear-gradient(160deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02));
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
`;

const HeroCardTitle = styled.h3`
  margin: 0 0 10px 0;
  font-size: 20px;
`;

const HeroCardList = styled.ul`
  margin: 0;
  padding-left: 18px;
  color: var(--muted);
  line-height: 1.6;
`;

const FeaturedSection = styled.section`
  padding: 10px 0 50px;
`;

const SectionHeader = styled.div`
  width: min(1200px, 92vw);
  margin: 0 auto 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
`;

const SectionTitle = styled.h2`
  margin: 0;
  font-size: clamp(24px, 3vw, 34px);
`;

const FeaturedGrid = styled.div`
  width: min(1200px, 92vw);
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const FeaturedCard = styled.div`
  padding: 18px;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.05);
  display: flex;
  gap: 16px;
  align-items: center;
`;

const FeaturedAvatar = styled.img`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(255, 255, 255, 0.2);
`;

const FeaturedInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const FeaturedName = styled.div`
  font-weight: 700;
`;

const FeaturedMeta = styled.div`
  color: var(--muted);
  font-size: 13px;
`;

const Loading = styled.div`
  color: var(--muted);
  font-size: 14px;
  padding: 10px 0;
`;

export default function Home() {
  const enrollmentNumber = localStorage.getItem('enrollmentNumber');
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await axios.get("https://alumni-app-beryl.vercel.app/api/find");
        setFeatured(res.data.slice(0, 3));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <Container1>
      <Navbar />

      <Hero>
        <HeroWrap>
          <HeroLeft>
            <HeroTitle>Connect with Alumni. Share the Journey.</HeroTitle>
            <HeroSubtitle>
              Discover alumni, explore their interview experiences, and help juniors
              with authentic guidance and career insights.
            </HeroSubtitle>
            <HeroActions>
              <Link to="/find">
                <button className="btn-primary">Find Alumni</button>
              </Link>
              {enrollmentNumber ? (
                <button className="btn-ghost" onClick={getProfile}>
                  Your Profile
                </button>
              ) : (
                <Link to="/register">
                  <button className="btn-ghost">Register as Alumni</button>
                </Link>
              )}
            </HeroActions>
            <Stats>
              <StatCard>
                <StatValue>One Place</StatValue>
                <StatLabel>All alumni profiles</StatLabel>
              </StatCard>
              <StatCard>
                <StatValue>Verified</StatValue>
                <StatLabel>Real interview experiences</StatLabel>
              </StatCard>
              <StatCard>
                <StatValue>Guided</StatValue>
                <StatLabel>Support for juniors</StatLabel>
              </StatCard>
            </Stats>
          </HeroLeft>

          <HeroCard>
            <HeroCardTitle>Why this helps</HeroCardTitle>
            <HeroCardList>
              <li>Learn what interview rounds look like</li>
              <li>Connect with alumni by company</li>
              <li>Build a stronger placement network</li>
            </HeroCardList>
          </HeroCard>
        </HeroWrap>
      </Hero>

      <FeaturedSection>
        <SectionHeader>
          <SectionTitle>Featured Alumni</SectionTitle>
          <Link to="/find" style={{ textDecoration: "none" }}>
            <button className="btn-ghost">Explore all</button>
          </Link>
        </SectionHeader>
        {loading ? (
          <div className="section">
            <Loading>Loading featured profiles...</Loading>
          </div>
        ) : (
          <FeaturedGrid>
            {featured.map(profile => (
              <FeaturedCard key={profile._id}>
                <FeaturedAvatar src={profile.profilePic} alt={profile.fullName} />
                <FeaturedInfo>
                  <FeaturedName>{profile.fullName}</FeaturedName>
                  <FeaturedMeta>{profile.company} · {profile.passingYear}</FeaturedMeta>
                </FeaturedInfo>
              </FeaturedCard>
            ))}
          </FeaturedGrid>
        )}
      </FeaturedSection>

      <List />
      <Batch />
      <Footer />
    </Container1>
  );
}
