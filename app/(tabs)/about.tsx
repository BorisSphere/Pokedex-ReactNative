import { useRouter } from "expo-router";
import styled from "styled-components/native";

export default function About() {
  const router = useRouter();
  return (
    <Container>
      <Title>About</Title>
    </Container>
  );
}
const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;
const Title = styled.Text`
  font-size: 24px;
`;
const SubTitle = styled.Text`
  font-size: 18px;
`;
const StartButton = styled.TouchableOpacity`
  margin-top: 20px;
  padding: 10px 20px;
  background-color: #007bff;
  border-radius: 5px;
`;
const StartButtonText = styled.Text`
  color: #ffffff;
  font-size: 18px;
`;
