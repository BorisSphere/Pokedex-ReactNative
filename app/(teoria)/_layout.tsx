import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Stack } from "expo-router";
import { Drawer } from "expo-router/drawer";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import { GestureHandlerRootView } from "react-native-gesture-handler";
export default function Layout() {
  return (
    <QueryClientProvider client={new QueryClient()}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        {/* // navegacion para panel lateral */}
        <Drawer>
          <Drawer.Screen
            name="index"
            options={{
              drawerLabel: "Home",
              title: "overview",
              drawerActiveTintColor: "#e91e63",
              drawerIcon: ({ color, size }) => (
                <MaterialIcons name="home" size={size} color={color} />
              ),
            }}
          />
          <Drawer.Screen
            name="lista"
            options={{
              drawerLabel: "Lista",
              title: "overview",
              drawerActiveTintColor: "blue",
              drawerIcon: ({ color, size }) => (
                <MaterialIcons name="album" size={size} color={color} />
              ),
            }}
          />
        </Drawer>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}
