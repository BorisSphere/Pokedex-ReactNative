import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router/tabs";
export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: () => <MaterialIcons name="home" size={24} />,
        }}
      />
      <Tabs.Screen name="about" />
    </Tabs>
  );
}
