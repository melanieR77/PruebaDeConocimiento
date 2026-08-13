// Bitacora.js
// Muestra la lista de eventos (del más nuevo al más viejo) con su hora.
// No recibe props: la lista sale del contexto.

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useMascota } from "../context/MascotaContext";

export default function Bitacora() {
  const { bitacora } = useMascota();

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Bitácora</Text>
      {bitacora.map((evento) => (
        <View key={evento.id} style={estilos.fila}>
          <Text style={estilos.hora}>{evento.hora}</Text>
          <Text style={estilos.texto}>{evento.texto}</Text>
        </View>
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 30,
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  fila: {
    flexDirection: "row",
    marginBottom: 6,
  },
  hora: {
    fontSize: 12,
    color: "#999",
    width: 90,
  },
  texto: {
    fontSize: 14,
    flex: 1,
  },
});
