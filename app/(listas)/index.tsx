import { useState } from "react";
import styled from "styled-components/native";
import Screen1 from "./screen1";
import Screen2 from "./screen2";

export default function Component() {
  const dataCategoria = [
    { id: 1, nombre: "FlatList", component: <Screen1 /> },
    { id: 2, nombre: "SectionList", component: <Screen2 /> },
  ];
  const [selectedCategory, setselectedCategory] = useState(dataCategoria[0]);
  return (
    <Container>
      <Title>Seleccione una Categoria</Title>
      <CategoriaSection>
        {dataCategoria.map((item) => {
          return (
            <CategoryContainer
              key={item.id}
              aria-selected={selectedCategory.id === item.id}
              onPress={() => setselectedCategory(item)}
            >
              <CategoryName aria-selected={selectedCategory.id === item.id}>
                {item.nombre}
              </CategoryName>
            </CategoryContainer>
          );
        })}
      </CategoriaSection>
      <ContentComponent>{selectedCategory.component}</ContentComponent>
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
const CategoriaSection = styled.View`
  margin-top: 30px;
  width: 100%;
  padding: 0 20px;
`;
const CategoryContainer = styled.TouchableOpacity`
  padding: 15px;
  background-color: ${(props) =>
    props["aria-selected"] ? "#007bff" : "#f0f0f0"};
  border-radius: 8px;
  margin-bottom: 15px;
`;
const CategoryName = styled.Text`
  font-size: 18px;
  color: ${(props) => (props["aria-selected"] ? "#fff" : "#000")};
`;
const ContentComponent = styled.View`
  flex: 1;
  background-color: #f9f9f9;
  width: 100%;
  margin-top: 20px;
`;
