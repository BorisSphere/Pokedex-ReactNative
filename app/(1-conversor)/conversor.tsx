import { useRouter } from "expo-router";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import styled from "styled-components/native";

export default function Conversor() {
  const router = useRouter();
  const [altura, setAltura] = useState("");
  const [metros, setMetros] = useState("");
  const calcular = () => {
    const cm = Number(altura);
    const metros = cm / 100;
    setMetros(metros.toString());
  };
  return (
    <Safe>
      <Container>
        <Content>
          <Title>Resultado</Title>
          <SubTitle>(cm) a (m)</SubTitle>

          <Input
            keyboardType="numeric"
            value={altura}
            onChangeText={setAltura}
            placeholder="Ingrese su altura"
          />

          <StartButton onPress={calcular}>
            <ButtonText>Calcular</ButtonText>
          </StartButton>
          {altura.length > 0 && <SubTitle>Resultado : {metros} m</SubTitle>}
        </Content>

        <BackButton onPress={() => router.push("/(1-conversor)")}>
          <ButtonText>Atras</ButtonText>
        </BackButton>
      </Container>
    </Safe>
  );
}

const Safe = styled(SafeAreaView)`
  flex: 1;
  background-color: #fff;
`;

const Container = styled.View`
  flex: 1;
  padding: 20px;
  justify-content: space-between;
`;

const Content = styled.View`
  align-items: center;
`;

const Title = styled.Text`
  font-size: 44px;
  font-weight: bold;
`;
const SubTitle = styled.Text`
  font-size: 28px;
  font-weight: 500;
  margin-top: 15px;
`;
const StartButton = styled.TouchableOpacity`
  margin-top: 20px;
  padding: 10px 20px;
  background-color: #007bff;
  border-radius: 5px;
`;
const BackButton = styled.TouchableOpacity`
  padding: 14px 0;
  align-items: center;
  background-color: red;
  border-radius: 8px;
`;

const ButtonText = styled.Text`
  color: #ffffff;
  font-size: 18px;
`;
const Input = styled.TextInput`
  height: 40px;
  border-radius: 10px;
  border-color: gray;
  border-width: 1px;
  width: 80%;
  margin-top: 20px;
  padding: 10px;
`;
