import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Linking,
  Button,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../Models/types/RootStack";

type Props = NativeStackScreenProps<RootStackParamList, "Details">;

export default function DetailScreen({ route }: Props) {
  const { item } = route.params;

  return (
    <ScrollView style={{ flex: 1, padding: 10 }}>
      {item.urlToImage ? (
        <Image source={{ uri: item.urlToImage }} style={styles.image} />
      ) : null}
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.source}>
        {item.source?.name} •{" "}
        {item.publishedAt ? new Date(item.publishedAt).toLocaleString() : ""}
      </Text>
      <Text style={styles.content}>{item.content ?? item.description}</Text>
      <View style={{ marginTop: 20 }}>
        <Button
          title="Abrir no site"
          onPress={() => Linking.openURL(item.url)}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: 220,
    borderRadius: 8,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  source: {
    color: "gray",
    marginBottom: 12,
  },
  content: {
    fontSize: 16,
    lineHeight: 22,
  },
});
