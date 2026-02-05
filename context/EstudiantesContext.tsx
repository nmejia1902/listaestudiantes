import React, { createContext, useState, useEffect, ReactNode } from "react";

export interface Estudiante {
  id: string;
  name: string;
}

interface ContextoProps {
  estudiantes: Estudiante[];
  agregarEstudiante: (nombre: string) => void;
}

export const EstudiantesContext = createContext<ContextoProps>(
  {} as ContextoProps
);

export const EstudiantesProvider = ({ children }: { children: ReactNode }) => {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([
    { id: "1", name: "Juan" },
    { id: "2", name: "Maria" },
    { id: "3", name: "Carlos" },
    { id: "4", name: "Ana" },
    { id: "5", name: "Luis" },
    { id: "6", name: "Pedro" },
    { id: "7", name: "Sofia" },
    { id: "8", name: "Miguel" },
    { id: "9", name: "Laura" },
    { id: "10", name: "Jose" }
  ]);

  useEffect(() => {
    const tiempo = setTimeout(() => {
      setEstudiantes((prev) => [
        ...prev,
        { id: Date.now().toString(), name: "Simulacion de entrada de datos de fuente externa 5 seg" }
      ]);
    }, 5000);

    return () => clearTimeout(tiempo);
  }, []);

  const agregarEstudiante = (nombre: string) => {
    setEstudiantes((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        name: nombre
      }
    ]);
  };

  return (
    <EstudiantesContext.Provider value={{ estudiantes, agregarEstudiante }}>
      {children}
    </EstudiantesContext.Provider>
  );
};
