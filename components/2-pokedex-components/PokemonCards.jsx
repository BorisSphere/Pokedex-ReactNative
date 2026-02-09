import { router, useRouter } from "expo-router";
import { Text } from "react-native";
import styled from "styled-components/native";

export default function PokemonCards({ pokemon }) {
  const typeColor = {
    grass: "#78C850",
    fire: "#F08030",
    water: "#6890F0",
    bug: "#A8B820",
    normal: "#A8A878",
    poison: "#A040A0",
    electric: "#F8D030",
    ground: "#E0C068",
    fairy: "#EE99AC",
    fighting: "#C03028",
    psychic: "#F85888",
    rock: "#B8A038",
    ghost: "#705898",
    ice: "#98D8D8",
    dragon: "#7038F8",
    dark: "#705848",
    steel: "#B8B8D0",
    flying: "#A890F0",
  };
  const primaryType = pokemon.types[0];
  const backgroundColor = typeColor[primaryType] || "#68A090";
  return (
    <Container
      backgroundColor={backgroundColor}
      onPress={() =>
        router.push({
          pathname: "/details",
          params: {
            backgroundColor: backgroundColor,
            item: JSON.stringify(pokemon),
            imagen: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`,
          },
        })
      }
    >
      <PokemonImage
        source={
          pokemon.id
            ? {
                uri: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`,
              }
            : require("../../assets/images/pokeball.png")
        }
      />
      <PokemonId>#{pokemon.id.toString().padStart(3, "0")}</PokemonId>
      <PokemonName>{pokemon.name}</PokemonName>
    </Container>
  );
}
const Container = styled.TouchableOpacity`
  flex: 1;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
  padding: 15px;
  background-color: ${(props) => props.backgroundColor};
  margin: 10px;
  height: 250px;
  position: relative;
  margin-top: 60px;
`;
const PokemonName = styled.Text`
  color: #202020;
  font-size: 16px;
  font-weight: bold;
  background-color: rgba(45, 45, 45, 0.1);
  border-radius: 30px;
  padding: 10px;
  position: absolute;
  bottom: 10px;
`;
const PokemonImage = styled.Image`
  width: 140px;
  height: 150px;
  position: absolute;
  top: -50px;
  object-fit: contain;
  background-color: rgba(255, 255, 255, 0.3);
  padding: 12px;
  border-radius: 50%;
`;
const PokemonId = styled.Text`
  color: #fff;
  font-size: 30px;
  margin-top: 5px;
  position: absolute;
  bottom: 80px;
  font-weight: bold;
`;
