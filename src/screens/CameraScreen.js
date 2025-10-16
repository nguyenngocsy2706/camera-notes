import React, { useEffect, useRef, useState } from "react";
import { View, Button, TextInput, Image, StyleSheet, Alert } from "react-native";
import Camera from "expo-camera";
import * as MediaLibrary from "expo-media-library";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { saveNote } from "../utils/storage";

export default function CameraScreen() {
  const [hasPermission, setHasPermission] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [caption, setCaption] = useState("");
  const cameraRef = useRef(null);

  useEffect(() => {
    (async () => {
      const cam = await Camera.requestCameraPermissionsAsync();
      const med = await MediaLibrary.requestPermissionsAsync();
      setHasPermission(cam.status === "granted" && med.status === "granted");
    })();
  }, []);

  const takePhoto = async () => {
    if (cameraRef.current) {
      const pic = await cameraRef.current.takePictureAsync();
      setPhoto(pic.uri);
    }
  };

  const savePhoto = async () => {
    if (!photo || !caption) {
      Alert.alert("Vui lòng chụp ảnh và nhập caption!");
      return;
    }
    await saveNote(photo, caption);
    setPhoto(null);
    setCaption("");
    Alert.alert("Đã lưu ảnh thành công!");
  };

  if (hasPermission === null) return <View />;
  if (hasPermission === false) return <Text>Không có quyền truy cập camera</Text>;

  return (
    <View style={{ flex: 1 }}>
      {!photo ? (
        <Camera.CameraView ref={cameraRef} style={{ flex: 1 }} />
      ) : (
        <Image source={{ uri: photo }} style={{ flex: 1 }} />
      )}
      <View style={styles.controls}>
        {photo ? (
          <>
            <TextInput
              style={styles.input}
              placeholder="Nhập caption..."
              value={caption}
              onChangeText={setCaption}
            />
            <Button title="Lưu ảnh" onPress={savePhoto} />
            <Button title="Chụp lại" onPress={() => setPhoto(null)} />
          </>
        ) : (
          <Button title="📷 Chụp ảnh" onPress={takePhoto} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  controls: {
    padding: 10,
    backgroundColor: "#fff",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 8,
    marginBottom: 10,
  },
});
