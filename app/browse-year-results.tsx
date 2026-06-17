import Ionicons from "@expo/vector-icons/Ionicons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, Text, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { Book, fetchBooksByYear } from "../lib/GoogleAPI";
import { useBookStore } from "../store/bookStore";

export default function resultsYear() {
  const router = useRouter();
  const setSelectedBook = useBookStore((state) => state.setSelectedBook);
  const { type, value } = useLocalSearchParams<{
    type: string;
    value: string;
  }>();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (type === "year" && value) {
      fetchBooksByYear(value).then((data) => {
        setBooks(data);
        setLoading(false);
      });
    }
  }, [type, value]);

  return (
    <View className="flex-1 bg-bg">
      <View className="flex-row justify-between items-center px-4 mt-20 pb-4">
        <Pressable onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#F0EEF4" />
        </Pressable>
        <Text className="text-text font-bold text-base">{value}</Text>
        <View className="w-6" />
      </View>

      {loading ? (
        <ActivityIndicator className="mt-20" size="small" color="#D4617A" />
      ) : books.length === 0 ? (
        <View className="flex-1 justify-center items-center">
          <Text className="text-text-hint">No books found.</Text>
        </View>
      ) : (
        <FlatList
          data={books}
          keyExtractor={(item) => item.id}
          numColumns={4} // Promenjeno na 4 kolone
          contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 8 }}
          // "flex-start" sprečava širenje elemenata kada ih ima manje od 4 u redu
          columnWrapperStyle={{
            justifyContent: "flex-start",
            gap: 8,
            marginBottom: 12,
          }}
          renderItem={({ item }) => (
            <Pressable
              // Fiksiramo maksimalnu širinu na ~23.5% kako bi 4 kartice stale sa razmakom (gap)
              style={{ width: "23.5%", maxWidth: "23.5%" }}
              onPress={() => {
                setSelectedBook(item); // Opciono, pošto već imaš store
                router.push({
                  pathname: "/book/[id]",
                  params: { id: item.id },
                });
              }}
            >
              {item.cover ? (
                <Image
                  source={{ uri: item.cover }}
                  style={{ aspectRatio: 2 / 3, borderRadius: 8 }}
                  resizeMode="cover"
                />
              ) : (
                <View
                  className="bg-surface2 rounded-lg items-center justify-center"
                  style={{ aspectRatio: 2 / 3 }}
                >
                  <Text
                    className="text-text-hint text-[10px] text-center px-1"
                    numberOfLines={3}
                  >
                    {item.title}
                  </Text>
                </View>
              )}
              <Text
                className="text-text text-[11px] font-bold mt-1"
                numberOfLines={1}
              >
                {item.title}
              </Text>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}
