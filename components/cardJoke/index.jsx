import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const cardJoke = ({ item, deleteJoke }) => {
    const handleDelete = () => {
    deleteJoke(item.id);
  };
  return (
    <View style={styles.jokeItem}>
      <Text style={styles.jokeSetup}>{item.setup}</Text>
      <Text style={styles.jokePunchline}>{item.punchline}</Text>
      <Pressable style={styles.deleteJokeBtn} onPress={() => handleDelete()}>
        <Text style={styles.deleteJokeBtnText}>Delete</Text>
      </Pressable>
    </View>
  )
}

export default cardJoke

const styles = StyleSheet.create({
  jokeItem: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginVertical: 8,
    marginHorizontal: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  jokeSetup: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },

  jokePunchline: {
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 22,
  },
  deleteJokeBtn: {
    marginTop: 10,
    backgroundColor: '#EF4444',
    padding: 8,
    borderRadius: 4,
    width: '90%',
  },
  deleteJokeBtnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  }
});
