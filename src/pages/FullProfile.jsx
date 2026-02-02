import styled from "styled-components";
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';
import Navbar from "../components/Navbar";
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const Container1 = styled.div``;

const Container = styled.div`
  padding: 30px 0 60px;
`;

const Card = styled.div`
  width: min(1100px, 92vw);
  margin: 0 auto 18px;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
  overflow: hidden;
`;

const Cover = styled.div`
  height: 220px;
  background-image: url(../Image/Cover.jpg);
  background-size: cover;
  background-position: center;
`;

const ProfileRow = styled.div`
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 20px;
  padding: 20px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const Avatar = styled.img`
  height: 140px;
  width: 140px;
  border-radius: 50%;
  border: 4px solid #0f151d;
  margin-top: -80px;
  background: #0f151d;
  object-fit: cover;
`;

const Name = styled.h2`
  margin: 0;
  font-size: clamp(22px, 3vw, 32px);
`;

const MetaGrid = styled.div`
  margin-top: 10px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 10px;
  color: var(--muted);
  font-size: 14px;
`;

const ActionRow = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 12px;
`;

const ActionButton = styled.button`
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text);
  padding: 8px 14px;
  border-radius: 999px;
  cursor: pointer;
`;

const ProgressWrap = styled.div`
  margin-top: 10px;
`;

const ProgressLabel = styled.div`
  font-size: 12px;
  color: var(--muted);
  margin-bottom: 6px;
`;

const ProgressBar = styled.div`
  height: 8px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 999px;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  width: ${props => props.value}%;
  background: var(--grad);
`;

const Section = styled.div`
  width: min(1100px, 92vw);
  margin: 0 auto 18px;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
  padding: 20px;
`;

const SocialGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
  margin-top: 10px;
`;

const SocialLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--text);
  text-decoration: none;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid var(--border);
`;

const SocialIcon = styled.img`
  height: 26px;
  width: 26px;
`;

const SectionTitle = styled.h3`
  margin: 0 0 8px 0;
`;

const Interview = styled.p`
  color: var(--text);
  line-height: 1.7;
`;

const Icon = styled.button`
  border: none;
  border-radius: 999px;
  background: var(--grad);
  color: #0b0f14;
  padding: 10px 16px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
`;

const Text = styled.span``;

export default function FullProfile() {
  const enrollmentNumber = localStorage.getItem('enrollmentNumber');
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`https://alumni-app-beryl.vercel.app/api/find/${id}`);
        setProfile(response.data);
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };
    fetchProfile();
  }, [id]);

  const completion = () => {
    if (!profile) return 0;
    const fields = [
      profile.fullName,
      profile.email,
      profile.college,
      profile.branch,
      profile.passingYear,
      profile.company,
      profile.package,
      profile.linkedIn,
      profile.instagram,
      profile.twitter,
      profile.interview,
      profile.profilePic,
    ];
    const filled = fields.filter(Boolean).length;
    return Math.round((filled / fields.length) * 100);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  if (!profile) {
    return <div className="section" style={{ padding: "30px 0", color: "var(--muted)" }}>Loading profile...</div>;
  }

  return (
    <Container1>
      <Navbar />
      <Container>
        <Card>
          <Cover />
          <ProfileRow>
            <Avatar src={profile?.profilePic} />
            <div>
              <Name>{profile?.fullName}</Name>
              <MetaGrid>
                <div>College: {profile?.college}</div>
                <div>Branch: {profile?.branch}</div>
                <div>Batch: {profile?.passingYear}</div>
                <div>Company: {profile?.company}</div>
                <div>Package: {profile?.package}</div>
              </MetaGrid>

              <ProgressWrap>
                <ProgressLabel>Profile completeness: {completion()}%</ProgressLabel>
                <ProgressBar>
                  <ProgressFill value={completion()} />
                </ProgressBar>
              </ProgressWrap>

              <ActionRow>
                <ActionButton onClick={handleCopy}>{copied ? "Link copied" : "Copy profile link"}</ActionButton>
                {enrollmentNumber === profile?.enrollmentNumber && (
                  <Link to={`/edit/${id}`} style={{ textDecoration: "none" }}>
                    <Icon><EditTwoToneIcon /> <Text>Edit Profile</Text></Icon>
                  </Link>
                )}
              </ActionRow>
            </div>
          </ProfileRow>
        </Card>

        <Section>
          <SectionTitle>Social Media</SectionTitle>
          <SocialGrid>
            {profile?.linkedIn && (
              <SocialLink href={profile?.linkedIn} rel="noreferrer" target="_blank">
                <SocialIcon src="../Image/linkedin.png" alt="LinkedIn" />
                LinkedIn
              </SocialLink>
            )}
            {profile?.instagram && (
              <SocialLink href={profile?.instagram} rel="noreferrer" target="_blank">
                <SocialIcon src="../Image/instagram.png" alt="Instagram" />
                Instagram
              </SocialLink>
            )}
            {profile?.twitter && (
              <SocialLink href={profile?.twitter} rel="noreferrer" target="_blank">
                <SocialIcon src="../Image/github.png" alt="GitHub" />
                GitHub
              </SocialLink>
            )}
          </SocialGrid>
        </Section>

        <Section>
          <SectionTitle>Interview Experience</SectionTitle>
          <Interview>{profile?.interview || "No interview experience added yet."}</Interview>
        </Section>
      </Container>
    </Container1>
  );
}
