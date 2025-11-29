// components/VistaPreviaCamara.js
import { Image, StyleSheet, Text, View } from 'react-native';

export default function VistaPreviaCamara({ foto }) {
  if (!foto) return null;
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.texto}>Foto capturada:</Text>
      <Image source={{ uri: foto.uri }} style={estilos.imagen} />
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: { marginTop: 16 },
  texto: { fontSize: 14, marginBottom: 8 },
  imagen: { width: '100%', aspectRatio: 3 / 4, borderRadius: 8 }
});
