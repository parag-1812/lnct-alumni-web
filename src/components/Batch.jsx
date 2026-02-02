import styled from "styled-components";

const Container = styled.section`
  padding: 40px 0 60px;
`;

const Wrapper = styled.div`
  width: min(1200px, 92vw);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Text = styled.h2`
  margin: 0;
  font-size: clamp(24px, 3vw, 34px);
`;

const ListW = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
`;

const ListB = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  border: 1px solid var(--border);
  padding: 18px;
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    border-color: rgba(255, 255, 255, 0.25);
  }
`;

const A = styled.a`
  color: var(--text);
  text-decoration: none;
  font-size: 16px;
  font-weight: 600;
`;

export default function Batch() {
  return (
    <Container>
      <Wrapper>
        <Text>Batch Wise List</Text>
        <ListW>
          <ListB>
            <A
              href="https://lnct.ac.in/wp-content/uploads/2023/05/LNCT-GROUP-Placed-Students-2022-23-BATCH.pdf"
              rel="noreferrer"
              target="_blank"
            >
              Batch 2022-2023
            </A>
          </ListB>
          <ListB>
            <A
              href="https://lnct.ac.in/wp-content/uploads/2022/10/Placment-Records.pdf"
              rel="noreferrer"
              target="_blank"
            >
              Batch 2021-2022
            </A>
          </ListB>
          <ListB>
            <A
              href="https://lnct.ac.in/wp-content/uploads/2021/07/LNCT-GROUP-PLACEMENT-RECOARD-2020-21-BATCH.pdf"
              rel="noreferrer"
              target="_blank"
            >
              Batch 2020-2021
            </A>
          </ListB>
          <ListB>
            <A
              href="https://lnct.ac.in/wp-content/uploads/2021/05/LNCT-GROUP-PLACEMENT-RECORD-2019-20.pdf"
              rel="noreferrer"
              target="_blank"
            >
              Batch 2019-2020
            </A>
          </ListB>
        </ListW>
      </Wrapper>
    </Container>
  );
}
