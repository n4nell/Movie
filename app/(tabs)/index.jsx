import { StyleSheet, ScrollView, View, Text, Image, Pressable, RefreshControl } from 'react-native';
import { useEffect, useState } from "react";
import { router } from 'expo-router';
import axios from 'axios';

export default function HomeScreen() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchMovies = async () => {
    try {
      const res = await axios.get('http://10.10.18.203:8080/api/movies');
      setMovies(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchMovies();
    setRefreshing(false);
  };

  const Skeleton = () => (
    <View style={styles.card}>
      <View style={styles.skeletonImage} />
      <View style={styles.info}>
        <View style={styles.skeletonTitle} />
        <View style={styles.skeletonText} />
        <View style={styles.skeletonRow} />
      </View>
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {loading
        ? Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} />)
        : movies.map(item => (
            <Pressable
              key={item.id}
              style={styles.card}
              onPress={() =>
                router.push({
                  pathname: "/detail",
                  params: { id: item.id }
                })
              }
            >
              <Image source={{ uri: item.image }} style={styles.image} />

              <View style={styles.info}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.duration}>{item.duration}</Text>
                <Text style={styles.genre}>{item.genre}</Text>
              </View>
            </Pressable>
          ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#daf5ff"
  },
  card: {
    flexDirection: "row",
    marginBottom: 20
  },
  image: {
    width: 100,
    height: 150,
    borderRadius: 15
  },
  info: {
    flex: 1,
    marginLeft: 15,
    marginTop: 15
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 3
  },
  duration: {
    fontSize: 13,
    color: "#8A97A8",
    marginVertical: 4
  },
  genre: {
    fontSize: 13,
    color: "#000"
  },

  // skeleton 
  skeletonImage: {
    width: 100,
    height: 150,
    borderRadius: 15,
    backgroundColor: "#ccc"
  },
  skeletonTitle: {
    width: "80%",
    height: 18,
    backgroundColor: "#ccc",
    borderRadius: 6,
    marginBottom: 10
  },
  skeletonText: {
    width: "50%",
    height: 14,
    backgroundColor: "#ccc",
    borderRadius: 6,
    marginBottom: 10
  },
  skeletonRow: {
    width: "70%",
    height: 14,
    backgroundColor: "#ccc",
    borderRadius: 6
  }
});