import { SectionList } from "react-native";
import styled from "styled-components/native";

export default function Screen2() {
  const renderItem = ({ item }: { item: { name: string; price: string } }) => (
    <ContainerItem>
      <SubTitle>
        {item.name} - {item.price}
      </SubTitle>
    </ContainerItem>
  );
  const dataSection = [
    {
      title: "Fruits",
      data: [
        { name: "Mango", price: "$ 2" },
        { name: "Apple", price: "$ 3" },
      ],
    },
    {
      title: "Vegetables",
      data: [
        { name: "Carrot", price: "$ 4" },
        { name: "Broccoli", price: "$ 5" },
      ],
    },
  ];
  const renderSectionHeader = ({ section }: { section: { title: string } }) => (
    <Title>{section.title}</Title>
  );
  return (
    <Container>
      <SectionList
        sections={dataSection}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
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
const ContainerItem = styled.View`
  flex-direction: row;
  gap: 20px;
  margin-bottom: 10px;
`;
