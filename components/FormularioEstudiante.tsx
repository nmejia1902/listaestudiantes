import { View, TextInput, Button, StyleSheet } from "react-native";
import { useContext, useState } from "react";
import { EstudiantesContext } from "../context/EstudiantesContext";

export default function FormularioEstudiante() {
  const [nombre, setNombre] = useState("");
  const { agregarEstudiante } = useContext(EstudiantesContext);

  const guardar = () => {
    if (nombre.trim().length > 0) {
      agregarEstudiante(nombre);
      setNombre("");
    }
  };

  return (
    <View style={styles.contenedor}>
      <TextInput
        placeholder="Nombre del estudiante"
        value={nombre}
        onChangeText={setNombre}
        style={styles.input}
      />
      <Button title="Agregar" onPress={guardar} />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    marginBottom: 20
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10
  }
});
