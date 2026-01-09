import { Tabs } from "expo-router";
import Entypo from '@expo/vector-icons/Entypo';
import Ionicons from '@expo/vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';


export default function RootLayout() {
  return (
  
  
  <Tabs screenOptions={{ tabBarActiveBackgroundColor:"coral"}}>
      <Tabs.Screen name="index" options={{ title: "Home" , tabBarIcon: ({color , focused}) => {
        return focused ? (
          <Ionicons name="home-outline" size={24} color="black" /> 
        ) : (
        <Entypo name="home" size={24} color={color}  /> 
        );
      },
   }}
  />

      <Tabs.Screen name="login" options={{ title: "Login" ,tabBarIcon: ({color, focused}) => {
      return focused ? (
       <AntDesign name="login" size={24} color="black" />
       ) :(
       <Entypo name="login" size={24} color="black"  />
       );
      },
    }}
    />  
  </Tabs>
  );
}
