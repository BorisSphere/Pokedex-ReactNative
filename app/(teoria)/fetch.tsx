import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Text } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import styled from "styled-components/native";

export default function Fetch() {
  // const [data, setdata] = useState([]);
  // const [loading, setloading] = useState(true);
  const { data, isLoading, error } = useQuery({
    queryKey: ["emojis"],
    queryFn: async () => {
      const response = await fetch("https://emojihub.yurace.pro/api/all");
      const data = await response.json();
      return data;
    },
  });
  // El tankstack query es una libreria que nos permite hacer consultas a una API de forma sencilla y eficiente, ademas de manejar el estado de la consulta y el cacheo de los datos. y ya no usamos useeffect
  // useEffect(() => {
  //   fetch("https://emojihub.yurace.pro/api/all")
  //     .then((response) => response.json())
  //     .then((data) => {
  //       setdata(data);
  //       setloading(false);
  //     });
  // }, []);
  if (isLoading) {
    return (
      <Container>
        <Title>Fetch</Title>
        <SubTitle>Loading...</SubTitle>
      </Container>
    );
  }
  if (error) {
    return (
      <Container>
        <Title>Error</Title>
        <SubTitle>Error en el servidor</SubTitle>
      </Container>
    );
  }
  return (
    <Container>
      <Title>Fetch</Title>
      <FlatList
        data={data.slice(0, 10)}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <SubTitle>
            {item.name} - {item.category}
          </SubTitle>
        )}
      />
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
