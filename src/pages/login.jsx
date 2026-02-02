import styled from "styled-components";
import Navbar2 from "../components/Navbar";
import { Link } from "react-router-dom";
import { useFormik } from 'formik';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Container1 = styled.div``;

const Container = styled.div`
  width: 100vw;
  min-height: calc(100vh - 80px);
  display: grid;
  place-items: center;
  padding: 40px 0;
`;

const Wrapper = styled.div`
  width: min(420px, 90vw);
  padding: 24px;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
`;

const Title = styled.h1`
  font-size: 22px;
  font-weight: 700;
  text-align: center;
  margin: 0 0 16px 0;
`;

const Image = styled.img`
  height: 80px;
  width: auto;
  margin: 0 auto 16px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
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

const Button = styled.button`
  margin-top: 8px;
  border: none;
  border-radius: 999px;
  padding: 12px 18px;
  background: var(--grad);
  color: #0b0f14;
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
`;

const SideText = styled.div`
  width: min(480px, 90vw);
  margin-top: 20px;
  text-align: center;
  color: var(--muted);
`;

const Button2 = styled.button`
  margin-top: 12px;
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 12px 18px;
  background: transparent;
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
`;

export default function Login() {
  const navigate = useNavigate();

  async function loginUser(credentials) {
    try {
      const response = await axios.post(
        `https://alumni-app-beryl.vercel.app/api/auth/login`,
        credentials
      );
      const { data } = response;
      const { enrollmentNumber } = data.user;
      localStorage.setItem('enrollmentNumber', enrollmentNumber);
      return data.msg;
    } catch (error) {
      console.error('Error:', error);
    }
  }

  const formik = useFormik({
    initialValues: {
      enrollmentNumber: '',
      password: ''
    },
    validateOnBlur: false,
    validateOnChange: false,
    onSubmit: async values => {
      const loginPromise = loginUser(values);
      loginPromise.then(function () { navigate('/'); });
    }
  });

  return (
    <Container1>
      <Navbar2 />
      <Container>
        <Wrapper>
          <Title>Login as Alumni</Title>
          <Image src="../Image/LNCT-Logo.png" alt="LNCT" />
          <Form>
            <Input {...formik.getFieldProps('enrollmentNumber')} placeholder="Enrollment No." />
            <Input {...formik.getFieldProps('password')} placeholder="Password" type="password" />
            <Button type="button" onClick={formik.handleSubmit}>Login</Button>
          </Form>
        </Wrapper>
        <SideText>
          Help your juniors connect with you and learn from real interview experiences.
          <Link to="/register" style={{ textDecoration: "none" }}>
            <div>
              <Button2>Register as Alumni</Button2>
            </div>
          </Link>
        </SideText>
      </Container>
    </Container1>
  );
}
