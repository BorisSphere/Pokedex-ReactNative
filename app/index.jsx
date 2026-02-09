import { FlatList, StatusBar } from "react-native";
import styled from "styled-components/native";
import { Link } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function Component() {
  const data = [
    { label: "Conversor", route: "/(1-conversor)" },
    { label: "Pokedex", route: "/(2-pokedex)" },
    { label: "Teoría", route: "/(teoria)" },
    { label: "Listas", route: "/(listas)" },
    { label: "Tabs", route: "/(tabs)" },
  ];
  const renderItem = ({ item }) => (
    <Link href={item.route} asChild>
      <LinkItem>
        <LinkText>{item.label}</LinkText>
        <Arrow name="arrow-forward" />
      </LinkItem>
    </Link>
  );
  return (
    <Container>
      <GradientBackground />
      {/* statusbar sirve para personalizar el color de la barra de estado */}
      <StatusBar barStyle={"dark-content"} />
      <Title>Lista de Rutas</Title>
      <FlatList data={data} renderItem={renderItem}></FlatList>
    </Container>
  );
}
const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  position: relative;
`;
const Title = styled.Text`
  font-size: 24px;
`;
const LinkItem = styled.TouchableOpacity`
  padding: 15px 20px;
  background-color: #007bff;
  border-radius: 5px;
  align-items: center;
  gap: 10px;
  width: 90%;
  margin: 10px auto;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`;
const LinkText = styled.Text`
  color: #ffffff;
  font-size: 18px;
`;
const Arrow = styled(MaterialIcons)`
  color: #ffffff;
  font-size: 24px;
`;
const GradientBackground = styled(LinearGradient).attrs({
  colors: ["#1db954", "transparent"],
  start: { x: 0, y: 0 },
  end: { x: 0, y: 0.5 },
})`
  width: 100%;
  height: 50%;
  position: absolute;
  top: 0;
`;
