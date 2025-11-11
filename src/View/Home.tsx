import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  TextInput,
  FlatList,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { useNewsViewModel } from "../ViewModel/useNewsViewModel";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { News } from "../Models/types/TypeNews";
import { RootStackParamList } from "../Models/types/RootStack";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const { news, loading, error, fetchNews } = useNewsViewModel();
  const [query, setQuery] = useState("atualidade");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchNews(query);
  }, []);

  const onSearch = () => fetchNews(query);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchNews(query);
    setRefreshing(false);
  }, [query]);

  const renderItem = ({ item }: { item: News }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("Details", { item })}
      style={styles.card}
      activeOpacity={0.8}
    >
      {item.urlToImage ? (
        <Image source={{ uri: item.urlToImage }} style={styles.thumb} />
      ) : (
        <View style={[styles.thumb, styles.thumbPlaceholder]}>
          <Text style={{ color: "#888" }}>Sem imagem</Text>
        </View>
      )}
      <View style={styles.cardContent}>
        <Text style={styles.title}>{item.title}</Text>
        {item.description ? (
          <Text numberOfLines={2} style={styles.description}>
            {item.description}
          </Text>
        ) : null}
        <Text style={styles.source}>
          {item.source?.name} •{" "}
          {item.publishedAt
            ? new Date(item.publishedAt).toLocaleDateString()
            : ""}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>MVVM News 🗞️</Text>

      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Buscar notícia..."
          placeholderTextColor="#999"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={onSearch}
          style={styles.search}
          returnKeyType="search"
        />
      </View>

      {loading && <ActivityIndicator size="large" color="#007BFF" style={{ marginTop: 20 }} />}

      {error && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={news}
        keyExtractor={(item) => item.url}
        renderItem={renderItem}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          !loading ? (
            <Text style={{ textAlign: "center", marginTop: 20, color: "#777" }}>
              Nenhuma notícia encontrada
            </Text>
          ) : null
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
    paddingHorizontal: 12,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 16,
    color: "#1A1A1A",
  },
  searchContainer: {
    marginBottom: 10,
  },
  search: {
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  card: {
    flexDirection: "row",
    marginBottom: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
  },
  thumb: {
    width: 120,
    height: 90,
  },
  thumbPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#eaeaea",
  },
  cardContent: {
    flex: 1,
    padding: 10,
    justifyContent: "space-between",
  },
  title: {
    fontWeight: "bold",
    fontSize: 15,
    marginBottom: 4,
    color: "#222",
  },
  description: {
    fontSize: 13,
    color: "#555",
  },
  source: {
    marginTop: 6,
    color: "#007BFF",
    fontSize: 12,
  },
  error: {
    color: "red",
    textAlign: "center",
    marginVertical: 10,
  },
});
