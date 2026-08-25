import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Movie } from "../types/Movie";
import MovieCard from "./MovieCard";

type Props = {
  title: string;
  movies: Movie[];
  onViewMore?: () => void;
};

export default function MovieSection({
  title,
  movies,
  onViewMore,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>

        <TouchableOpacity onPress={onViewMore}>
          <Text style={styles.viewMore}>View More</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={movies}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <MovieCard movie={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
  },

  viewMore: {
    fontSize: 14,
    fontWeight: "600",
  },
});