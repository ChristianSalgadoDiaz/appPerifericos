// App.js
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PantallaFunciones from './screens/PantallaFunciones';
import PantallaInicioSesion from './screens/PantallaInicioSesion';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="InicioSesion">
        <Stack.Screen
          name="InicioSesion"
          component={PantallaInicioSesion}
          options={{ title: 'Inicio de sesión' }}
        />
        <Stack.Screen
          name="Funciones"
          component={PantallaFunciones}
          options={{ title: 'GPS y Cámara' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
