import { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, ScrollView} from "react-native";
import axios from "axios";
import { useLocalSearchParams } from "expo-router";
import { Spinner, HStack, Heading, Center } from 'native-base';

export default function Detail() {
  const { id } = useLocalSearchParams();
  const [movie, setMovie] = useState();

  const spinner = () => {
    return (
        <Center flex={1}>
        <HStack space={2} justifyContent="center" alignItems="center">
            <Spinner accessibilityLabel="Loading posts" />
            <Heading color="primary.500" fontSize="md">
            Loading
            </Heading>
        </HStack>
        </Center>
    );
    };

  useEffect(() => {
    axios
      .get(`http://10.10.18.203:8080/api/movies/${id}`)
      .then(res => setMovie(res.data))
      .catch(console.log);
  }, []);

  if (!movie) return spinner();

  return (
    <ScrollView style={styles.container}>

      <View style={styles.card}>
        <Image source={{ uri: movie.image }} style={styles.image} />

        <View style={styles.info}>
          <Text style={styles.title}>{movie.title}</Text>
          <Text style={styles.genre}>Genre : {movie.genre}</Text>
          <Text style={styles.duration}>Duration : {movie.duration}</Text>
        </View>
      </View>

      <Text style={styles.synopsisTitle}>SYNOPSIS</Text>
      <Text style={styles.synopsis}>{movie.synopsis}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{ 
    flex:1,
    padding:20,
    backgroundColor:"#daf5ff" 
  },
  card:{ 
    flexDirection:"row",
    marginBottom:30 
  },
  image:{ 
    width:120,
    height:180,
    borderRadius:15 
  },
  info:{ 
    flex:1,
    marginLeft:20 
  },
  title:{ 
    fontSize:20,
    fontWeight:"bold",
    marginVertical:15 
  },
  text:{ 
    fontSize:13,
    color:"#555",
    marginBottom:8
  },
  synopsisTitle:{ 
    fontSize:20,
    fontWeight:"bold",
    marginBottom:10 
  },
  synopsis:{ 
    fontSize:15,
    lineHeight:28,
    color:"#444" 
  }
});