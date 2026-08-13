// App.js
// Pantalla principal. Envuelve toda la app en <MascotaProvider> para que
// cualquier componente, sin importar cuán anidado esté, pueda usar useMascota().

import React from "react";
import { SafeAreaView, ScrollView, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";

import { MascotaProvider } from "./context/MascotaContext";
import Cabecera from "./components/Cabecera";
import ModoNoche from "./components/ModoNoche";
import Indicadores from "./components/Indicadores";
import PanelAcciones from "./components/PanelAcciones";
import Bitacora from "./components/Bitacora";

export default function App() {
  return (
    // MascotaProvider es la ÚNICA parte de la app que recibe "props"
    // (children), porque no hay otra forma de envolver componentes en React.
    <MascotaProvider>
      <SafeAreaView style={estilos.contenedor}>
        <StatusBar style="dark" />
        <ScrollView contentContainerStyle={estilos.scroll}>
          <Cabecera />
          <ModoNoche />
          <Indicadores />
          <PanelAcciones />
          <Bitacora />
        </ScrollView>
      </SafeAreaView>
    </MascotaProvider>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: "#FFF7EC",
  },
  scroll: {
    padding: 16,
    paddingTop: 30,
  },
});
