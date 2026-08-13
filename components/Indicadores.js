// Indicadores.js
// Muestra los tres indicadores (alimento, energía, ánimo) con su porcentaje
// y una barrita de progreso simple hecha con Views.
// No recibe props: los indicadores salen del contexto.

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useMascota } from "../context/MascotaContext";

export default function Indicadores() {
  const { indicadores } = useMascota();

  return (
    <View style={estilos.contenedor}>
      {indicadores.map((indicador) => (
        <View key={indicador.id} style={estilos.fila}>
          <Text style={estilos.etiqueta}>{indicador.nombre}</Text>
          <Text style={estilos.porcentaje}>{indicador.valor}%</Text>
          {/* Barra de progreso hecha a mano con dos Views */}
          <View style={estilos.barraFondo}>
            <View
              style={[
                estilos.barraRelleno,
                { width: `${indicador.valor}%` },
              ]}
            />
          </View>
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
    marginBottom: 16,
  },
  fila: {
    marginBottom: 10,
  },
  etiqueta: {
    fontSize: 16,
    marginBottom: 2,
  },
  porcentaje: {
    fontSize: 14,
    color: "#555",
    marginBottom: 4,
  },
  barraFondo: {
    height: 10,
    backgroundColor: "#eee",
    borderRadius: 5,
    overflow: "hidden",
  },
  barraRelleno: {
    height: 10,
    backgroundColor: "#4CAF50",
  },
});
