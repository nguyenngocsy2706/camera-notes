import React, { useEffect, useState } from "react";
import { View, FlatList, Image, Text, StyleSheet } from "react-native";
import { getNotes } from "../utils/storage";

export default function GalleryScreen() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const data = await getNotes();
      setNotes(data);
    };
    const unsubscribe = setInterval(fetch, 1000);
    return () => clearInterval(unsubscribe);
  }, []);

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={notes}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.path }} style={styles.image} />
            <Text style={styles.caption}>{item.caption}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    overflow: "hidden",
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 200,
  },
  caption: {
    padding: 8,
    fontSize: 16,
  },
});
