import styled from "styled-components";
import Navbar2 from "../components/Navbar";
import React, { useState, useRef } from "react";
import "./Register.css";
import { useFormik } from 'formik';
import axios from 'axios';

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

const Image = styled.img`
  height: 80px;
  width: auto;
  display: block;
  margin: 0 auto 16px;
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

export default function Register() {
  const [image, setImage] = useState(null);
  const hiddenFileInput = useRef(null);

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

  const onUpload = async e => {
    const base64 = await handleImageChange(e);
    setImage(base64);
  };

  const handleClick = () => {
    hiddenFileInput.current.click();
  };

  const convertImageToBase64 = (image) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(reader.result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(image);
    });
  };

  async function registerUser(credentials) {
    try {
      if (!image) {
        credentials.profilePic = "../Image/profile.png";
      } else {
        credentials.profilePic = await convertImageToBase64(image);
      }
      const { data: { msg } } = await axios.post(
        `https://alumni-app-beryl.vercel.app/api/auth/register`,
        credentials
      );
      return msg;
    } catch (error) {
      console.error('Error:', error);
    }
  }

  const formik = useFormik({
    initialValues: {
      fullName: '',
      email: '',
      college: '',
      branch: '',
      passingYear: '',
      company: '',
      package: '',
      enrollmentNumber: '',
      password: '',
      confirmPassword: '',
      linkedIn: '',
      instagram: '',
      twitter: '',
      interview: '',
      profilePic: ''
    },
    validateOnBlur: false,
    validateOnChange: false,
    onSubmit: async values => {
      if (values.password !== values.confirmPassword) {
        alert('Passwords do not match');
      }
      values.profilePic = image ? await convertImageToBase64(image) : '';
      const registerPromise = registerUser(values);
      registerPromise.then(function () { window.location.href = '/'; });
    }
  });

  return (
    <Container1>
      <Navbar2 />
      <Container>
        <Wrapper>
          <Title>Register as Alumni</Title>
          <Subtitle>All fields marked with * are required.</Subtitle>
          <Image src="../Image/LNCT-Logo.png" alt="LNCT" />
          <Form>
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
                    onChange={onUpload}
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
                <Input {...formik.getFieldProps('fullName')} placeholder="Full Name" />
                <Label>College<RequiredLabel>*</RequiredLabel></Label>
                <Input {...formik.getFieldProps('college')} placeholder="College" />
                <Label>Enrollment Number<RequiredLabel>*</RequiredLabel></Label>
                <Input {...formik.getFieldProps('enrollmentNumber')} placeholder="Enrollment No." />
                <Label>Company<RequiredLabel>*</RequiredLabel></Label>
                <Input {...formik.getFieldProps('company')} placeholder="Company" />
                <Label>Password<RequiredLabel>*</RequiredLabel></Label>
                <Input {...formik.getFieldProps('password')} placeholder="Password" type="password" />
              </Column>

              <Column>
                <SectionTitle>Academic & Contact</SectionTitle>
                <Label>Email<RequiredLabel>*</RequiredLabel></Label>
                <Input {...formik.getFieldProps('email')} placeholder="Email" type="email" />
                <Label>Branch<RequiredLabel>*</RequiredLabel></Label>
                <Input {...formik.getFieldProps('branch')} placeholder="Branch" />
                <Label>Passing Year<RequiredLabel>*</RequiredLabel></Label>
                <Input {...formik.getFieldProps('passingYear')} placeholder="Passing Year" />
                <Label>Package<RequiredLabel>*</RequiredLabel></Label>
                <Input {...formik.getFieldProps('package')} placeholder="Package" />
                <Label>Confirm Password<RequiredLabel>*</RequiredLabel></Label>
                <Input {...formik.getFieldProps('confirmPassword')} placeholder="Confirm Password" type="password" />
              </Column>
            </FormGrid>

            <Column>
              <SectionTitle>Social Media</SectionTitle>
              <Label>LinkedIn</Label>
              <Input {...formik.getFieldProps('linkedIn')} placeholder="LinkedIn Profile" />
              <Label>Instagram</Label>
              <Input {...formik.getFieldProps('instagram')} placeholder="Instagram Profile" />
              <Label>GitHub</Label>
              <Input {...formik.getFieldProps('twitter')} placeholder="Github Profile" />
            </Column>

            <Column>
              <SectionTitle>Interview Experience</SectionTitle>
              <Textarea {...formik.getFieldProps('interview')} rows="10" placeholder="Write your detailed interview experience" />
            </Column>

            <Button type="button" onClick={formik.handleSubmit}>Register</Button>
          </Form>
        </Wrapper>
      </Container>
    </Container1>
  );
}
