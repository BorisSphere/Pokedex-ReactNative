import { StatusBar } from "expo-status-bar";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  Text,
  View,
} from "react-native";
import styled from "styled-components/native";
import axios from "axios";
import { useInfiniteQuery } from "@tanstack/react-query";
import PokemonCards from "../../components/2-pokedex-components/PokemonCards";
export default function Index() {
  const mostrarPokemons = async ({
    pageParam = "https://pokeapi.co/api/v2/pokemon?limit=20",
  }) => {
    const response = await axios.get(`${pageParam}`);
    const data = await Promise.all(
      response.data.results.map(async (pokemon) => {
        try {
          const pokemonResponse = await axios.get(pokemon.url);

          return {
            id: pokemonResponse.data.id,
            name: pokemonResponse.data.name,
            types: pokemonResponse.data.types.map((t) => t.type.name),
          };
        } catch (error) {
          console.error(`Error fetching data for ${pokemon.name}:`, error);
          return {
            id: null,
            name: "No tiene",
            types: [],
          };
        }
      }),
    );
    return {
      ...response.data,
      data,
    };
  };
  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["pokemons"],
    queryFn: mostrarPokemons,
    getNextPageParam: (p) => p.next || undefined,
  });
  const allPokemons = data?.pages.flatMap((page) => page.data) ?? [];
  const renderItem = ({ item }) => <PokemonCards pokemon={item} />;
  if (isLoading)
    return (
      <View>
        <ActivityIndicator size="large" color="#43abf5" />
      </View>
    );
  if (isError) return <Text>Error: {isError}</Text>;
  return (
    <Container
      style={Platform.OS === "ios" ? { paddingTop: 0 } : { paddingTop: 50 }}
    >
      <StatusBar style="dark" />
      <ImagenFondo source={require("../../assets/images/pokeball.png")} />
      <Header>
        <UserData>
          <ImagenUser
            source={require("../../assets/images/user.png")}
          ></ImagenUser>
        </UserData>
        <Title>Pokédex</Title>
      </Header>
      <FlatList
        numColumns={2}
        keyExtractor={(item, index) => index.toString()}
        data={allPokemons}
        renderItem={renderItem}
        onEndReached={() => {
          if (hasNextPage) fetchNextPage(); //carga mas dato cuando se llega al final
        }}
        ListFooterComponent={
          isFetchingNextPage ? (
            <ActivityIndicator size="large" color="#43abf5" />
          ) : null
        }
      />
    </Container>
  );
}
const Container = styled.View`
  flex: 1;
  position: relative;
  background-color: rgba(208, 23, 23, 0.8);
  padding: 10px;
`;
const ImagenFondo = styled.Image`
  position: absolute;
  height: 300px;
  width: 300px;
  top: 0;
  right: -70px;
  opacity: 0.5;
  object-fit: contain;
`;
//#region header
const Header = styled.View``;
const UserData = styled.View`
  height: 60px;
  width: 60px;
  border-radius: 8px;
  background-color: #fff;
  padding: 8px;
  align-self: flex-end;
  position: relative;
  margin-top: 20px;
`;
const ImagenUser = styled.Image`
  width: 100%;
  height: 100%;
`;
const Title = styled.Text`
  font-size: 36px;
  color: #fff;
  font-weight: bold;
`;
//#endregion
