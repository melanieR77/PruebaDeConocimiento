// PanelAcciones.js
// Los cuatro botones: Alimentar, Jugar, Descansar y Reiniciar.
// No recibe props: las funciones salen del contexto con useMascota().

import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { useMascota } from "../context/MascotaContext";

export default function PanelAcciones() {
  const { alimentar, jugar, descansar, reiniciar, puedeJugar } = useMascota();

  return (
    <View style={estilos.contenedor}>
      <TouchableOpacity style={estilos.boton} onPress={alimentar}>
        <Text style={estilos.textoBoton}>Alimentar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[estilos.boton, !puedeJugar && estilos.botonDeshabilitado]}
        onPress={jugar}
        disabled={!puedeJugar}
      >
        <Text style={estilos.textoBoton}>
          Jugar{!puedeJugar ? " (sin energía)" : ""}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={estilos.boton} onPress={descansar}>
        <Text style={estilos.textoBoton}>Descansar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[estilos.boton, estilos.botonReiniciar]}
        onPress={reiniciar}
      >
        <Text style={estilos.textoBoton}>Reiniciar</Text>
      </TouchableOpacity>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    marginBottom: 16,
  },
  boton: {
    backgroundColor: "#FFA45C",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 8,
  },
  botonDeshabilitado: {
    backgroundColor: "#ccc",
  },
  botonReiniciar: {
    backgroundColor: "#B0B0B0",
  },
  textoBoton: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
