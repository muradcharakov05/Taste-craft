import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Импорт экранов 
import Authorization from './(tabs)/Authorization';
import RegistrationPage from './RegistrationPage'; 
import MainPage from './(tabs)/main'; 
import Asdasd from './(tabs)/asdasd'; 
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Auth">
        <Stack.Screen name="Authorization" component={Authorization} />
        <Stack.Screen name="Registration" component={RegistrationPage} />
         <Stack.Screen name="Main" component={MainPage} />
         <Stack.Screen name="Asdasd" component={Asdasd} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
