import { useRouter } from "expo-router";
import { Text, TextInput } from "react-native";
import styled from "styled-components/native";

export default function Component() {
  const router = useRouter();
  return (
    <Container>
      <Icon source={require("../../assets/images/react-logo.png")} />
      <Title>Conversor</Title>
      <SubTitle>(cm) a (m)</SubTitle>

      <StartButton onPress={() => router.push("/1-conversor/conversor")}>
        <StartButtonText>Iniciar</StartButtonText>
      </StartButton>
      <TeoriaButton onPress={() => router.push("/teoria")}>
        <StartButtonText>Ir a Teoria</StartButtonText>
      </TeoriaButton>
    </Container>
  );
}
const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;
const Title = styled.Text`
  font-size: 44px;
  font-weight: bold;
`;
const SubTitle = styled.Text`
  font-size: 28px;
  font-weight: 500;
`;
const StartButton = styled.TouchableOpacity`
  margin-top: 20px;
  padding: 10px 20px;
  background-color: #007bff;
  border-radius: 5px;
`;
const TeoriaButton = styled.TouchableOpacity`
  margin-top: 20px;
  padding: 10px 20px;
  background-color: #08ab39;
  border-radius: 5px;
`;
const StartButtonText = styled.Text`
  color: #ffffff;
  font-size: 18px;
`;

const Icon = styled.Image`
  width: 100px;
  height: 100px;
  margin-bottom: 20px;
`;
