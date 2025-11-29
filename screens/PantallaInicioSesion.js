// screens/PantallaInicioSesion.js
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import datosUsuarios from '../data/usuarios.json';

export default function PantallaInicioSesion({ navigation }) {
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [enValidacion, setEnValidacion] = useState(false);

  const validarCredenciales = () => {
    setEnValidacion(true);

    const encontrado = datosUsuarios.usuarios.find(
      (u) => u.usuario.trim() === usuario.trim() && u.contrasena === contrasena
    );

    setTimeout(() => {
      setEnValidacion(false);
      if (encontrado) {
        navigation.replace('Funciones', { usuario: encontrado.usuario });
      } else {
        Alert.alert('Acceso denegado', 'Usuario o contraseña incorrectos.');
      }
    }, 350);
  };

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Bienvenido</Text>

      <Text style={estilos.etiqueta}>Usuario</Text>
      <TextInput
        value={usuario}
        onChangeText={setUsuario}
        autoCapitalize="none"
        placeholder="Ingresa tu usuario"
        style={estilos.entrada}
      />

      <Text style={estilos.etiqueta}>Contraseña</Text>
      <TextInput
        value={contrasena}
        onChangeText={setContrasena}
        placeholder="Ingresa tu contraseña"
        secureTextEntry
        style={estilos.entrada}
      />

      <Button
        title={enValidacion ? 'Validando...' : 'Ingresar'}
        onPress={validarCredenciales}
        disabled={enValidacion}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: { flex: 1, padding: 20, justifyContent: 'center' },
  titulo: { fontSize: 24, fontWeight: '600', marginBottom: 24, textAlign: 'center' },
  etiqueta: { fontSize: 14, marginTop: 12, marginBottom: 6 },
  entrada: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 }
});
