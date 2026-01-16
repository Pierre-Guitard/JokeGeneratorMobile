import AsyncStorage from '@react-native-async-storage/async-storage';


export const storageService = {
  saveJokes: async (jokes) => {
    try {
      await AsyncStorage.setItem('jokes', JSON.stringify(jokes));
    } catch (error) {
      console.error('error while saving the joke', error);
    }
  },

  loadJokes: async () => {
    try {
      const jokes = await AsyncStorage.getItem('jokes');
      return jokes ? JSON.parse(jokes) : [];
    } catch (error) {
      console.error('error while loading the jokes', error);
      return [];
    }
  }
};
