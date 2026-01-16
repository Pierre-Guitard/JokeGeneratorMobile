import { StyleSheet, Text, View, TextInput, Pressable } from 'react-native'
import { useState } from 'react';

const JokeCreationScreen = ({ navigation, addJoke }) => {
  
  const [setup, setSetup] = useState('');
  const [punchline, setPunchline] = useState('');
  const [setupError, setSetupError] = useState('');
  const [punchlineError, setPunchlineError] = useState('');
  

  function validateSetup() {
    if (setup.trim() === '') {
      setSetupError("Le setup est requis");
      return false;
    }
    setSetupError('');
    return true;
  }

  function validatePunchline() {
    if (punchline.trim() === '') {
      setPunchlineError("Le punchline est requis");
      return false;
    }
    setPunchlineError('');
    return true;
  }

  function handleSubmit() {
    const isSetupValid = validateSetup();
    const isPunchlineValid = validatePunchline();

    if (isSetupValid && isPunchlineValid) {
      const jokeData = {
        setup: setup.trim(),
        punchline: punchline.trim(),
      };
      console.log("jokeData", jokeData);
      
      addJoke(jokeData);
      navigation.goBack();
    }
  }
  
  // const handleSubmit = (jokeData) => {
  //   addJoke(jokeData);
  //   navigation.goBack();
  // };


  return (
   <View style={styles.container}>
         <Text style={styles.title}>JokeGenerator</Text>
         <Text style={styles.subtitle}>(This page is to use ONLY if you already are funny and have good jokes)</Text>
   

            <View style={styles.jokeContainer}>
              <Text style={styles.JokeInput}>Setup:</Text>
              <TextInput style={styles.JokeTextInput} value={setup} onChangeText={setSetup} />
              <Text style={styles.JokeInput}>Punchline: </Text>
              <TextInput style={styles.JokeTextInput} value={punchline} onChangeText={setPunchline} />
            </View>
            {setupError && <Text style={{ color: 'red' }}>{setupError}</Text>}

         <View style={styles.createJokeBox}>
           
           <Pressable
             style={styles.jokeGeneratorBtn}
             onPress={() => handleSubmit()}
           >
             <Text style={styles.jokeGeneratorBtnText}>CREATE YOUR OWN JOKE</Text>
           </Pressable>
         </View>
       </View>
     )
   }
   
   export default JokeCreationScreen
   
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
       marginTop: 60,
       paddingHorizontal: 20,
       borderRadius: 10,
       alignItems: "center",
       // flex: 1,
       width: "50%",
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
      JokeTextInput: {
        borderWidth: 1,
        borderColor: "#000000",
        borderRadius: 5,
        padding: 5,
        width: "100%",
      },
     jokeGeneratorBtnText: {
       color: "#fffefe",
       fontWeight: "bold",
     }
   });