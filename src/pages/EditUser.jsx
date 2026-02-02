import styled from "styled-components";
import Navbar2 from "../components/Navbar";
import React, { useState, useRef, useEffect } from "react";
import "./Register.css";
import axios from 'axios';
import { useParams } from "react-router-dom";

const Container1 = styled.div`
  width: 100vw;
  overflow-x: hidden;
`;

const Container = styled.div`
  width: 100vw;
  min-height: calc(100vh - 80px);
  padding: 40px 0 60px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
`;

const Wrapper = styled.div`
  width: min(980px, 92vw);
  padding: 28px;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: 700;
  text-align: center;
  margin: 0 0 6px 0;
`;

const Subtitle = styled.p`
  margin: 0 0 18px 0;
  text-align: center;
  color: var(--muted);
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const SectionTitle = styled.h3`
  margin: 0 0 6px 0;
  font-size: 18px;
`;

const Label = styled.label`
  color: var(--text);
  font-size: 14px;
`;

const Input = styled.input`
  padding: 12px 16px;
  font-size: 15px;
  background-color: #0f151d;
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 12px;

  &:focus {
    outline: none;
    border-color: rgba(255, 255, 255, 0.3);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const Textarea = styled.textarea`
  font-size: 15px;
  background-color: #0f151d;
  color: var(--text);
  padding: 14px 16px;
  border: 1px solid var(--border);
  border-radius: 12px;

  &:focus {
    outline: none;
    border-color: rgba(255, 255, 255, 0.3);
  }
`;

const Button = styled.button`
  align-self: center;
  border: none;
  border-radius: 999px;
  padding: 14px 28px;
  background: var(--grad);
  color: #0b0f14;
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
`;

const Profile = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ProfilePic = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const RequiredLabel = styled.span`
  color: #ff7a59;
  font-weight: 600;
  margin-left: 4px;
`;

export default function EditUser() {
  const [image, setImage] = useState(null);
  const [profile, setProfile] = useState(null);
  const { id } = useParams();
  const hiddenFileInput = useRef(null);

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

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    const imgname = event.target.files[0].name;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      const img = new window.Image();
      img.src = reader.result;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxSize = Math.max(img.width, img.height);
        canvas.width = maxSize;
        canvas.height = maxSize;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(
          img,
          (maxSize - img.width) / 2,
          (maxSize - img.height) / 2
        );
        canvas.toBlob(
          (blob) => {
            const file = new File([blob], imgname, {
              type: "image/png",
              lastModified: Date.now(),
            });
            setImage(file);
          },
          "image/jpeg",
          0.8
        );
      };
    };
  };

  const handleClick = () => {
    hiddenFileInput.current.click();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`https://alumni-app-beryl.vercel.app/api/find/${id}`, profile);
      window.location.href = `/profile/${id}`;
    } catch (error) {
      console.error("Error updating profile:", error.response?.data || error);
    }
  };

  if (!profile) {
    return <div className="section" style={{ padding: "30px 0", color: "var(--muted)" }}>Loading...</div>;
  }

  return (
    <Container1>
      <Navbar2 />
      <Container>
        <Wrapper>
          <Title>Edit Your Profile</Title>
          <Subtitle>All fields marked with * are required.</Subtitle>
          <Form onSubmit={handleSubmit}>
            <Profile>
              <Label>
                Upload Profile Picture<RequiredLabel>*</RequiredLabel>
              </Label>
              <ProfilePic>
                <div onClick={handleClick} style={{ cursor: "pointer" }}>
                  {image ? (
                    <img src={URL.createObjectURL(image)} alt="upload" className="img-display-after" />
                  ) : (
                    <img src="../Image/profile.png" alt="upload" className="img-display-before" />
                  )}
                  <input
                    id="image-upload-input"
                    type="file"
                    name="profilePic"
                    onChange={handleImageChange}
                    ref={hiddenFileInput}
                    style={{ display: "none" }}
                  />
                </div>
              </ProfilePic>
            </Profile>

            <FormGrid>
              <Column>
                <SectionTitle>Basic Information</SectionTitle>
                <Label>Full Name<RequiredLabel>*</RequiredLabel></Label>
                <Input type="text" name="fullName" value={profile?.fullName} onChange={handleInputChange} />
                <Label>College<RequiredLabel>*</RequiredLabel></Label>
                <Input type="text" name="college" value={profile?.college} onChange={handleInputChange} />
                <Label>Enrollment Number<RequiredLabel>*</RequiredLabel></Label>
                <Input type="text" name="enrollmentNumber" value={profile?.enrollmentNumber} disabled />
                <Label>Company<RequiredLabel>*</RequiredLabel></Label>
                <Input type="text" name="company" value={profile?.company} onChange={handleInputChange} />
              </Column>

              <Column>
                <SectionTitle>Academic & Contact</SectionTitle>
                <Label>Email<RequiredLabel>*</RequiredLabel></Label>
                <Input type="email" name="email" value={profile?.email} disabled />
                <Label>Branch<RequiredLabel>*</RequiredLabel></Label>
                <Input type="text" name="branch" value={profile?.branch} onChange={handleInputChange} />
                <Label>Passing Year<RequiredLabel>*</RequiredLabel></Label>
                <Input type="text" name="passingYear" value={profile?.passingYear} onChange={handleInputChange} />
                <Label>Package<RequiredLabel>*</RequiredLabel></Label>
                <Input type="text" name="package" value={profile?.package} onChange={handleInputChange} />
              </Column>
            </FormGrid>

            <Column>
              <SectionTitle>Social Media</SectionTitle>
              <Label>LinkedIn</Label>
              <Input type="text" name="linkedIn" value={profile?.linkedIn} onChange={handleInputChange} />
              <Label>Instagram</Label>
              <Input type="text" name="instagram" value={profile?.instagram} onChange={handleInputChange} />
              <Label>GitHub</Label>
              <Input type="text" name="twitter" value={profile?.twitter} onChange={handleInputChange} />
            </Column>

            <Column>
              <SectionTitle>Interview Experience</SectionTitle>
              <Textarea rows="10" name="interview" value={profile?.interview} onChange={handleInputChange}></Textarea>
            </Column>

            <Button type="submit">Update</Button>
          </Form>
        </Wrapper>
      </Container>
    </Container1>
  );
}
