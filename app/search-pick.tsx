import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { Book, searchBooks } from "../lib/GoogleAPI";
import { useBookStore } from "../store/bookStore";

export default function SearchPickScreen() {
  const router = useRouter();
  const addPickedBook = useBookStore((state) => state.addPickedBooks);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const selectedSlot = useBookStore((state) => state.selectedFavouriteSlot);
  const addFavouriteBook = useBookStore((state) => state.addFavouriteBook);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timeout = setTimeout(async () => {
      setLoading(true);
      const data = await searchBooks(query);
      setResults(data);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <View className="flex-1 bg-bg">
      <View className="flex-row items-center px-4 gap-3 pt-20 pb-4">
        <Pressable className="" onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#F0EEF4" />
        </Pressable>

        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search books..."
          placeholderTextColor="#5E5B6A"
          className="flex-1 h-14 border border-border rounded-full px-6 bg-surface text-text"
          autoFocus
        />
      </View>
      {loading && <ActivityIndicator color="#D4617A" size="small" />}

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => {
              if (selectedSlot !== null) {
                addFavouriteBook(item, selectedSlot);
              } else {
                addPickedBook(item);
              }
              router.back();
            }}
            className="flex-row gap-3 py-3 border-b border-border"
          >
            {item.cover ? (
              <Image
                source={{ uri: item.cover }}
                style={{ width: 50, height: 75, borderRadius: 6 }}
                resizeMode="cover"
              />
            ) : (
              <View className="bg-surface2 rounded-md items-center justify-center">
                <Text className="text-text-hint text-xs text-center mx-1">
                  {item.title}
                </Text>
              </View>
            )}

            <View className="flex-1 justify-center gap-1">
              <Text className="text-text font-bold text-sm" numberOfLines={2}>
                {item.title}
              </Text>
              <Text className="text-text-muted text-xs">{item.author}</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}
