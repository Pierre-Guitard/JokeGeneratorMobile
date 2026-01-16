import { StyleSheet, Text, View, FlatList, Pressable } from 'react-native'
import React from 'react'
import CardJoke from '../../components/cardJoke'
import { useNavigation } from '@react-navigation/native';

const JokeListScreen = ({ navigation, jokes, deleteJoke }) => {

  // const fakeJokes = [
  //   {
  //     id: '1',
  //     setup: 'Why did the scarecrow win an award?',
  //     punchline: 'Because he was outstanding in his field!'
  //   },
  //   {
  //     id: '2',
  //     setup: 'Why don’t scientists trust atoms?',
  //     punchline: 'Because they make up everything!'
  //   },
  //   {
  //     id: '3',
  //     setup: 'What do you call a fake noodle?',
  //     punchline: 'An impasta!'
  //   }
  // ]

  return (
    <View style={styles.container}>
             <Text style={styles.title}>JokeGenerator</Text>
             <Text style={styles.subtitle}>(This page references all the best jokes on the planet. (almost))</Text>
       
              <View style={styles.btnNavBox}>
                <Pressable style={styles.jokeGeneratorBtn} onPress={() => navigation.navigate('JokeGeneratorScreen')}>
                  <Text style={styles.jokeGeneratorBtnText}>Generate a random joke</Text>
                </Pressable>

                <Pressable style={styles.jokeGeneratorBtn} onPress={() => navigation.navigate('JokeCreationScreen')}>
                  <Text style={styles.jokeGeneratorBtnText}>Create your own joke</Text>
                </Pressable>
              </View>
                <View style={styles.jokeContainer}>
                  {jokes && jokes.length > 0 ? (
                    <FlatList
                      data={jokes}
                      keyExtractor={(item) => item.id}
                      renderItem={({ item }) => (
                        <CardJoke item={item} deleteJoke={deleteJoke} />
                      )}
                    />
                  ) : (
                    <Text>No jokes Yet</Text>
                  )}
                </View>
           </View>
         )
       }
       
       export default JokeListScreen
       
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
           marginHorizontal: 20,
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
           padding: 15,
           marginTop: 20,
           paddingHorizontal: 20,
           borderRadius: 10,
           alignItems: "center",
           // flex: 1,
           width: "50%",
         },
         jokeContainer: {
           width: "90%",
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
         },
          btnNavBox: {
          flexDirection: "row",
          gap: 20,
          marginTop: 30,
          }
       });