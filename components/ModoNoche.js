// ModoNoche.js
// Un Switch para prender/apagar el modo noche.
// Todo sale del contexto: no recibe props.

import React from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import { useMascota } from "../context/MascotaContext";

export default function ModoNoche() {
  const { modoNoche, alternarModoNoche } = useMascota();

  return (
    <View style={estilos.fila}>
      <Text style={estilos.texto}>Modo noche</Text>
      <Switch value={modoNoche} onValueChange={alternarModoNoche} />
    </View>
  );
}

const estilos = StyleSheet.create({
  fila: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
  },
  texto: {
    fontSize: 16,
  },
});
