import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@photo_notes";

export const getNotes = async () => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json != null ? JSON.parse(json) : [];
  } catch (e) {
    console.error(e);
    return [];
  }
};

export const saveNote = async (path, caption) => {
  try {
    const notes = await getNotes();
    notes.push({ path, caption });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (e) {
    console.error(e);
  }
};
