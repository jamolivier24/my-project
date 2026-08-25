import { Image, StyleSheet, Text, View } from "react-native";
import { Movie } from "../types/Movie";

type Props = {
  movie: Movie;
};

export default function MovieCard({ movie }: Props) {
  return (
    <View style={styles.card}>
      <Image
        source={{
          uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
        }}
        style={styles.poster}
      />

      <Text style={styles.title} numberOfLines={2}>
        {movie.title}
      </Text>

      <Text style={styles.rating}>
        ⭐ {movie.vote_average.toFixed(1)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 140,
    marginRight: 12,
  },

  poster: {
    width: 140,
    height: 210,
    borderRadius: 10,
  },

  title: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: "600",
  },

  rating: {
    marginTop: 4,
    fontSize: 13,
  },
});