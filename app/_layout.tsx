import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import styled from "styled-components/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Platform } from "react-native";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    // el safe sirve para ios y platform para android y es para evitar que el contenido se pise con la barra de estado
    <Safe {...(Platform.OS === "android" ? { edges: ["top"] } : {})}>
      {/* // <Safe style={{ paddingTop: Platform.OS === "android" ? 50 : 0 }}> */}
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(tabs)" />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </Safe>
  );
}
const Safe = styled(SafeAreaView)`
  flex: 1;
  background-color: #fff;
`;
