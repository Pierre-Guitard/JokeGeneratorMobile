import { StyleSheet, Text, View, Pressable, } from 'react-native'
import React from 'react'
import { getRandomJoke } from '../../services/jokeApi'

const JokeGeneratorScreen = ({ navigation, addJoke }) => {
  
  // const fakeJoke ={
  //   setup: 'Why did the scarecrow win an award?',
  //   punchline: 'Because he was outstanding in his field!'
  //   }
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(false);
  const [joke, setJoke] = React.useState('');

  const handleGenerateJoke = async () => {
    try {
      setLoading(true);
      setError(false);
      const data = await getRandomJoke();
      setJoke(data);
      setLoading(false);
    } catch (err) {
      setError(true);
      setError(err.message);
      setLoading(false);
    }finally {
      setLoading(false);
    }
  }

  function handleSubmit() {
    if (joke) {
      const jokeData = {
        setup: joke.setup,
        punchline: joke.punchline,
      };
      addJoke(jokeData);
      navigation.goBack();
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>JokeGenerator</Text>
      <Text style={styles.subtitle}>The best way to be funny, for boring people</Text>

      <View style={styles.createJokeBox}>
        
        <Pressable
          style={styles.jokeGeneratorBtn}
          onPress={() => handleGenerateJoke()}
        >
          <Text style={styles.jokeGeneratorBtnText}>GENERATE A JOKE</Text>
        </Pressable>
      </View>

      { loading && <Text>Loading...</Text>}
      { error && <Text>Error fetching joke. Please try again.</Text>}
      {joke && (
        <View style={styles.jokeContainer}>
          <Text style={styles.JokeInput}>Setup:</Text>
          <Text style={styles.JokeInput}>{joke.setup}</Text>
          <Text style={styles.JokeInput}>Punchline: </Text>
          <Text style={styles.JokeInput}>{joke.punchline}</Text>

          <Pressable
          style={styles.saveJokeBtn}
          onPress={() => handleSubmit()}
        >
          <Text style={styles.saveJokeBtnText}>Save this joke</Text>
        </Pressable>
        </View>)}

    </View>
  )
}

export default JokeGeneratorScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#CBF3F0",
    
  },
  title: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 95,
  },
  subtitle: {
    color: "#AAAAAA",
    fontSize: 18,
    fontWeight: "300",
    marginTop: 10,
  },
  createJokeBox: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "center",
    gap: 12,
    // justifyContent: "space-between",
    marginTop: 30,
  },
  jokeGeneratorBtn: {
    backgroundColor: "#114B5F" ,
    padding: 30,
    marginTop: 120,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: "center",
    // flex: 1,
    width: "50%",
  },
  saveJokeBtn: {
    backgroundColor: "#28A745",
    padding: 15,
    marginTop: 20,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  jokeContainer: {
    marginTop: 50,
    backgroundColor: "#FFFF",
    gap: 10,
    alignItems: "center",
    borderRadius: 10,
    padding: 20,
    marginHorizontal: 20,

  },
  JokeInput: {
    color: "#000000",
    paddingHorizontal: 10,
    fontWeight: "500",
    fontSize: 16,
  },
  jokeGeneratorBtnText: {
    color: "#fffefe",
    fontWeight: "bold",
  }
});