import { useLocalSearchParams, useRouter } from "expo-router";
import { Button, Image, Text, View } from "react-native";
import styled from "styled-components/native";
export default function Screen2() {
  const router = useRouter();
  const { nombre, curso } = useLocalSearchParams();
  return (
    <View>
      <Imagen source={require("../../assets/images/icon.png")} />
      <Text style={{ fontSize: 20, color: "red" }}>Styled Components</Text>
      <Title>
        Styled Components Screen 22 {"\n"}
        {nombre} - {curso}
      </Title>
      <Button
        title="Go to Screen index"
        onPress={() => router.push("/")}
      ></Button>
      <Button
        title="Go to Screen #3"
        onPress={() => router.push("/screen3")}
      ></Button>
    </View>
  );
}
const Imagen = styled.Image`
  width: 100px;
  height: 90px;
`;
const Title = styled.Text`
  color: green;
  font-size: 24px;
`;
