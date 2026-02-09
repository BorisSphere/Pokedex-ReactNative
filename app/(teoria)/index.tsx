import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";
import styled, { ThemeProvider } from "styled-components/native";
import { darkTheme, lightTheme } from "../../styles/theme";
import { useState } from "react";
export default function Screen1() {
  const [count, setcount] = useState(0);
  const onPress = () => {
    setcount(count + 1);
  };

  const [isDarkTheme, setisDarkTheme] = useState(false);
  const router = useRouter();
  const toggleTheme = () => {
    setisDarkTheme((prevTheme) => !prevTheme);
  };
  const currentTheme = isDarkTheme ? darkTheme : lightTheme;

  const data = {
    nombre: "boris",
    curso: "react native",
  };
  return (
    <ThemeProvider theme={currentTheme}>
      <Container>
        <Text style={styles.text}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius,
          aliquam.1
        </Text>
        <ButtonNavigation
          onPress={() =>
            router.push({ pathname: "/(teoria)/screen2", params: data })
          }
        >
          <ButtonText>Go to Screen 2</ButtonText>
        </ButtonNavigation>
        <ButtonNavigation
          onPress={() =>
            router.push({ pathname: "/(teoria)/lista", params: data })
          }
        >
          <ButtonText>Go to Lista</ButtonText>
        </ButtonNavigation>
        <ButtonNavigation
          onPress={() =>
            router.push({ pathname: "/(teoria)/gradientes", params: data })
          }
        >
          <ButtonText>Go to Gradientes</ButtonText>
        </ButtonNavigation>
        <ButtonNavigation
          onPress={() =>
            router.push({ pathname: "/(teoria)/fetch", params: data })
          }
        >
          <ButtonText>Go to Fetch</ButtonText>
        </ButtonNavigation>
        <ButtonNavigation
          onPress={() =>
            router.push({ pathname: "/(teoria)/tankStackQuery", params: data })
          }
        >
          <ButtonText>Go to TankStackQuery</ButtonText>
        </ButtonNavigation>
        <Button onPress={onPress} title="Aumentar contador" />
        <Button onPress={() => setcount(0)} title="Reset contador" />
        <Button title="Toggle Theme" onPress={toggleTheme} />
        {/* <Button
        title="Go to Screen 2"
        onPress={() => router.replace("/(teoria)/screen2")} //con replace no se puede volver atras
        ></Button> */}
        <Text style={styles.text}>Contador: {count}</Text>
      </Container>
    </ThemeProvider>
  );
}
const Container = styled.View`
  background-color: ${({ theme }) => theme.colors.background};
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
`;
const ButtonNavigation = styled.Pressable`
  background-color: ${({ theme }) => theme.colors.primary};
  padding: 12px;
  border-radius: 8px;
  align-items: center;
  margin-top: 10px;
`;

const ButtonText = styled.Text`
  color: white;
  font-size: 16px;
`;
const styles = StyleSheet.create({
  text: {
    color: "black",
    fontSize: 20,
  },
});
// https://www.youtube.com/watch?v=GaXEzkDs6Yk
