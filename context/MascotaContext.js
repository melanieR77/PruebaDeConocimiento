// MascotaContext.js
//
// Aquí vive TODO el estado de la app (los datos y las funciones).
// La idea es que ningún componente reciba props: todos van a "pedir"
// lo que necesitan usando el hook useMascota() que exportamos al final.

import React, { createContext, useContext, useState } from "react";

// 1) Creamos el contexto (al principio está vacío, sin valor por defecto)
const MascotaContext = createContext(null);

// 2) Valores iniciales, para no repetir código en reiniciar()
const VALOR_INICIAL = 60;

const indicadoresIniciales = [
  { id: "alimento", nombre: "Alimento", valor: VALOR_INICIAL },
  { id: "energia", nombre: "Energía", valor: VALOR_INICIAL },
  { id: "animo", nombre: "Ánimo", valor: VALOR_INICIAL },
];

// Función chiquita de ayuda: no deja que un número baje de 0 ni suba de 100
function limitar(numero) {
  if (numero < 0) return 0;
  if (numero > 100) return 100;
  return numero;
}

// Función chiquita de ayuda: agarra la hora actual en formato "HH:MM:SS"
function horaActual() {
  return new Date().toLocaleTimeString();
}

// 3) El Provider. ESTA es la única excepción a la regla de "sin props":
//    recibe "children" porque es la única forma de envolver la app.
export function MascotaProvider({ children }) {
  const [nombre, setNombre] = useState("Pixel");
  const [indicadores, setIndicadores] = useState(indicadoresIniciales);
  const [modoNoche, setModoNoche] = useState(false);
  const [bitacora, setBitacora] = useState([
    { id: Date.now(), texto: "Pixel llegó a su nuevo hogar", hora: horaActual() },
  ]);

  // Función de ayuda para leer el valor actual de un indicador por su id
  function obtenerValor(id) {
    const encontrado = indicadores.find((ind) => ind.id === id);
    return encontrado ? encontrado.valor : 0;
  }

  // Función de ayuda: aplica cambios a varios indicadores a la vez.
  // "cambios" es un objeto como { alimento: +20, energia: -5, animo: +5 }
  function aplicarCambios(cambios) {
    setIndicadores((indicadoresPrevios) =>
      indicadoresPrevios.map((ind) => {
        const cambio = cambios[ind.id] || 0;
        return { ...ind, valor: limitar(ind.valor + cambio) };
      })
    );
  }

  // Función de ayuda: agrega una línea nueva arriba de la bitácora
  function agregarEvento(texto) {
    setBitacora((previa) => [
      { id: Date.now() + Math.random(), texto, hora: horaActual() },
      ...previa,
    ]);
  }

  // ----- Datos derivados (se calculan solos, no se guardan en estado) -----

  const necesitaAyuda = indicadores.some((ind) => ind.valor === 0);
  const energiaActual = obtenerValor("energia");
  const puedeJugar = energiaActual >= 15;

  const promedio =
    indicadores.reduce((suma, ind) => suma + ind.valor, 0) / indicadores.length;

  let estadoAnimo = "Normal";
  if (necesitaAyuda) {
    estadoAnimo = "Crítico";
  } else if (promedio >= 70) {
    estadoAnimo = "Feliz";
  } else if (promedio >= 40) {
    estadoAnimo = "Normal";
  } else {
    estadoAnimo = "Decaído";
  }

  // ----- Acciones que el usuario dispara desde los botones -----

  function alimentar() {
    aplicarCambios({ alimento: +20, energia: -5, animo: +5 });
    agregarEvento(`${nombre} comió un pescadito`);
  }

  function jugar() {
    if (!puedeJugar) return; // por seguridad, aunque el botón ya estará deshabilitado
    aplicarCambios({ alimento: -10, energia: -15, animo: +20 });
    agregarEvento(`${nombre} jugó y se puso muy feliz`);
  }

  function descansar() {
    const energiaGanada = modoNoche ? 40 : 25;
    aplicarCambios({ alimento: -10, energia: energiaGanada, animo: -5 });
    agregarEvento(
      modoNoche
        ? `${nombre} durmió profundamente en modo noche`
        : `${nombre} tomó una siesta`
    );
  }

  function reiniciar() {
    setIndicadores(indicadoresIniciales);
    setBitacora([{ id: Date.now(), texto: "Todo volvió a empezar", hora: horaActual() }]);
  }

  function alternarModoNoche() {
    setModoNoche((previo) => !previo);
    agregarEvento(!modoNoche ? "Se encendió el modo noche" : "Se apagó el modo noche");
  }

  // 4) Este es el "paquete" completo de datos y funciones que
  //    vamos a compartir con toda la app a través del contexto.
  const valorCompartido = {
    nombre,
    setNombre,
    indicadores,
    estadoAnimo,
    necesitaAyuda,
    puedeJugar,
    modoNoche,
    alternarModoNoche,
    bitacora,
    alimentar,
    jugar,
    descansar,
    reiniciar,
  };

  return (
    <MascotaContext.Provider value={valorCompartido}>
      {children}
    </MascotaContext.Provider>
  );
}

// 5) Nuestro hook propio. Cualquier componente que necesite datos
//    de la mascota simplemente hace: const { ... } = useMascota();
export function useMascota() {
  const contexto = useContext(MascotaContext);
  if (!contexto) {
    throw new Error("useMascota() debe usarse dentro de un <MascotaProvider>");
  }
  return contexto;
}
