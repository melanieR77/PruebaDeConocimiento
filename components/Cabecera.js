import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useMascota } from "../context/MascotaContext";

function colorSegunEstado(estadoAnimo) {
  if (estadoAnimo === "Feliz") return "#4CAF50";
  if (estadoAnimo === "Normal") return "#FFC107";
  if (estadoAnimo === "Decaído") return "#FF9800";
  return "#E53935"; // Crítico
}

export default function Cabecera() {
  const { nombre, estadoAnimo } = useMascota();

  return (
    <View style={estilos.contenedor}>
      <View
        style={[
          estilos.imagenGrande,
          { backgroundColor: colorSegunEstado(estadoAnimo) },
        ]}
      />
      <Text style={estilos.nombre}>{nombre}</Text>
      <Text style={estilos.estado}>Estado de ánimo: {estadoAnimo}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    alignItems: "center",
    marginBottom: 16,
  },
  imagenGrande: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },
  nombre: {
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 10,
  },
  estado: {
    fontSize: 16,
    color: "#555",
    marginTop: 2,
  },
});
