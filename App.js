import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StyleSheet, Text, View } from 'react-native';
import JokeCreationScreen from "./screens/JokeCreationScreen";
import JokeGeneratorScreen from "./screens/JokeGeneratorScreen";
import JokeListScreen from "./screens/JokeListScreen";
import { storageService } from "./services/storageService";
import React from "react";

const Stack = createNativeStackNavigator();

export default function App() {

  
  const [jokes, setJokes] = React.useState([]);

  React.useEffect(() => {
    const loadJokes = async () => {
      const loadedJokes = await storageService.loadJokes();
      setJokes(loadedJokes);
    };
    loadJokes();
  }, []);

  React.useEffect(() => {
    storageService.saveJokes(jokes);
  }, [jokes]);

  const addJoke = (data) => {
    const jokeWithId = {
      id: Date.now().toString(),
      setup: data.setup,
      punchline: data.punchline,
    };
    const updatedJokes = [...jokes, jokeWithId];
    setJokes(updatedJokes);
  };

  const deleteJoke = (id) => {
    setJokes((prevState) => prevState.filter((joke) => joke.id !== id));
  };

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="JokeListScreen">
        {/* <Stack.Screen name="JokeGeneratorScreen" component={JokeGeneratorScreen} /> */}
        <Stack.Screen name="JokeGeneratorScreen">
          {(props) => <JokeGeneratorScreen {...props} addJoke={addJoke} />}
        </Stack.Screen>

        <Stack.Screen name="JokeListScreen">
          {(props) => <JokeListScreen {...props} jokes={jokes}  deleteJoke={deleteJoke} />}
        </Stack.Screen>


        <Stack.Screen name="JokeCreationScreen">
          {(props) => <JokeCreationScreen {...props} addJoke={addJoke} />}
        </Stack.Screen>
      </Stack.Navigator>

    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
