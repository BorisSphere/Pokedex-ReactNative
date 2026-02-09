import { router, useLocalSearchParams, useRouter } from "expo-router";
import tinyColor from "tinycolor2";
import styled from "styled-components/native";
import { LinearGradient } from "expo-linear-gradient";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

export default function Details() {
  const { item, imagen, backgroundColor } = useLocalSearchParams();
  const pokemon = JSON.parse(item);
  const rgbacolor = tinyColor(backgroundColor).setAlpha(0.8).toRgbString();
  return (
    <Container>
      <LinearGradient
        colors={[rgbacolor, backgroundColor]}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Header>
          <MaterialIcons
            name="arrow-back"
            size={36}
            color="#fff"
            onPress={() => router.back()}
          />
          <MaterialIcons name="star-border" size={36} color="#fff" />
        </Header>
        <Content>
          <ContentImage source={require("../../assets/images/pokeball.png")} />
          <PokemonImage source={{ uri: imagen }} />
          <Title>{pokemon.name.toUpperCase()}</Title>
        </Content>
      </LinearGradient>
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
  color: #202020;
  font-size: 36px;
  font-weight: bold;
  background-color: rgba(45, 45, 45, 0.1);
  border-radius: 30px;
  padding: 10px;
`;
const Header = styled.View`
  flex-direction: row;
  justify-content: space-between;
  padding: 20px;
  width: 100%;
`;
const Content = styled.View`
  flex: 1;
  width: 100%;
  background-color: ${(props) => props.backgroundColor};
  border-top-left-radius: 30px;
  border-top-right-radius: 30px;
  padding: 20px;
  justify-content: center;
  align-items: center;
`;
const PokemonImage = styled.Image`
  height: 300px;
  width: 300px;
  right: 0;
`;
const ContentImage = styled.Image`
  position: absolute;
  opacity: 0.6;
  height: 370px;
  width: 370px;
  display: flex;
  justify-content: center;
  align-items: center;
`;
