// screens/PantallaFunciones.js
import { Camera } from 'expo-camera';
import * as Ubicacion from 'expo-location';
import { useRef, useState } from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';
import VistaPreviaCamara from '../components/VistaPreviaCamara';

export default function PantallaFunciones({ route, navigation }) {
  const { usuario } = route.params || {};
  const [coordenadas, setCoordenadas] = useState(null);
  const [permisoCamaraOtorgado, setPermisoCamaraOtorgado] = useState(null);
  const [camaraAbierta, setCamaraAbierta] = useState(false);
  const [foto, setFoto] = useState(null);
  const referenciaCamara = useRef(null);

  const solicitarPermisoUbicacionYObtener = async () => {
    try {
      const { status } = await Ubicacion.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permiso denegado', 'Se requiere permiso de ubicación.');
        return;
      }
      const posicion = await Ubicacion.getCurrentPositionAsync({
        accuracy: Ubicacion.Accuracy.High
      });
      setCoordenadas({
        latitud: posicion.coords.latitude,
        longitud: posicion.coords.longitude
      });
    } catch (e) {
      Alert.alert('Error', 'No fue posible obtener la ubicación.');
    }
  };

  const abrirCamara = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    setPermisoCamaraOtorgado(status === 'granted');
    if (status !== 'granted') {
      Alert.alert('Permiso denegado', 'Se requiere permiso de cámara.');
      return;
    }
    setCamaraAbierta(true);
    setFoto(null);
  };

  const tomarFotografia = async () => {
    try {
      if (referenciaCamara.current) {
        const resultado = await referenciaCamara.current.takePictureAsync({
          quality: 0.7,
          skipProcessing: true
        });
        setFoto(resultado);
        setCamaraAbierta(false);
      }
    } catch (e) {
      Alert.alert('Error', 'No se pudo capturar la imagen.');
    }
  };

  const cerrarSesion = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'InicioSesion' }]
    });
  };

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.encabezado}>Hola, {usuario || 'usuario'}</Text>

      <View style={estilos.bloque}>
        <Text style={estilos.tituloBloque}>GPS</Text>
        <Button title="Obtener ubicación" onPress={solicitarPermisoUbicacionYObtener} />
        {coordenadas && (
          <Text style={estilos.coordenadas}>
            Lat: {coordenadas.latitud.toFixed(6)} | Lon: {coordenadas.longitud.toFixed(6)}
          </Text>
        )}
      </View>

      <View style={estilos.bloque}>
        <Text style={estilos.tituloBloque}>Cámara</Text>
        {!camaraAbierta && <Button title="Abrir cámara y tomar foto" onPress={abrirCamara} />}
        {camaraAbierta && (
          <View style={estilos.marcoCamara}>
            <Camera style={estilos.camara} type={CameraType.back} ref={referenciaCamara} />
            <View style={estilos.accionesCamara}>
              <Button title="Capturar" onPress={tomarFotografia} />
              <Button title="Cancelar" color="#888" onPress={() => setCamaraAbierta(false)} />
            </View>
          </View>
        )}
        <VistaPreviaCamara foto={foto} />
      </View>

      <View style={estilos.bloque}>
        <Button title="Salir" color="#c62828" onPress={cerrarSesion} />
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: { flex: 1, padding: 16 },
  encabezado: { fontSize: 20, fontWeight: '600', marginBottom: 16 },
  bloque: { marginBottom: 24 },
  tituloBloque: { fontSize: 16, fontWeight: '500', marginBottom: 8 },
  coordenadas: { marginTop: 8, fontSize: 14 },
  marcoCamara: { marginTop: 8, borderRadius: 8, overflow: 'hidden' },
  camara: { width: '100%', aspectRatio: 3 / 4 },
  accionesCamara: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 }
});
