import { View, Text, FlatList } from "react-native";
import { useContext } from "react";
import { EstudiantesContext } from "../context/EstudiantesContext";

export default function ListaEstudiantes() {
  const { estudiantes } = useContext(EstudiantesContext);

  return (
    <FlatList
      data={estudiantes}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={{ padding: 10 }}>
          <Text>{item.name}</Text>
        </View>
      )}
    />
  );
}
