import { useRouter } from "expo-router";
import { FlatList, SectionList } from "react-native";
import styled from "styled-components/native";

export default function Lista() {
  const router = useRouter();
  const data = [
    { name: "Mango", price: "$ 2" },
    { name: "Item 2", price: "$ 3" },
    { name: "Item 3", price: "$ 4" },
    { name: "Item 4", price: "$ 5" },
    { name: "Item 5", price: "$ 6" },
  ];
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
      <Title>Flatlist</Title>
      <FlatList data={data} renderItem={renderItem} />
      <Title>Sectionlist</Title>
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
const ContainerItem = styled.View`
  flex-direction: row;
  gap: 20px;
  margin-bottom: 10px;
`;
