import { View, Text, StyleSheet } from "react-native";
import { EstudiantesProvider } from "./context/EstudiantesContext";
import ListaEstudiantes from "./components/ListaEstudiantes";
import FormularioEstudiante from "./components/FormularioEstudiante";

export default function App() {
  return (
    <EstudiantesProvider>
      <View style={styles.contenedor}>
        <Text style={styles.titulo}>Lista de estudiantes</Text>
        <FormularioEstudiante />
        <ListaEstudiantes />
      </View>
    </EstudiantesProvider>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    padding: 20,
    marginTop: 40
  },
  titulo: {
    fontSize: 20,
    marginBottom: 15
  }
});
