import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList } from "react-native";
import styled from "styled-components/native";

export default function Screen1() {
  const [datas, setDatas] = useState<Array<{ name: string; price: string }>>(
    [],
  );
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const cargarData = () => {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      const newData = llamarData(page);
      setDatas([...datas, ...newData]);
      setPage(page + 1);
      setLoading(false);
    }, 1500);
  };
  useEffect(() => {
    cargarData();
  }, []);

  const llamarData = (page: number) => {
    return Array.from({ length: 20 }, (_, i) => ({
      name: `Item ${i + 1 + (page - 1) * 20}`,
      price: `$ ${i + 2 + (page - 1) * 20}`,
    }));
  };
  const dataExtensa = Array.from({ length: 1000 }, (_, i) => ({
    name: `Item ${i + 1}`,
    price: `$ ${i + 2}`,
  }));
  const renderItem = ({ item }: { item: { name: string; price: string } }) => (
    <ContainerItem>
      <SubTitle>
        {item.name} - {item.price}
      </SubTitle>
    </ContainerItem>
  );
  return (
    <Container>
      <FlatList
        data={datas}
        renderItem={renderItem}
        keyExtractor={(item) => item.name}
        onEndReached={cargarData}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading ? <ActivityIndicator size="large" color="#0000ff" /> : null
        }
      />
    </Container>
  );
}
const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;
const SubTitle = styled.Text`
  font-size: 18px;
`;
const ContainerItem = styled.View`
  flex-direction: row;
  gap: 20px;
  margin-bottom: 10px;
`;
