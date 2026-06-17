import Ionicons from "@expo/vector-icons/Ionicons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ChevronDown, ChevronRight } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { FlatList, ScrollView } from "react-native-gesture-handler";
import { Book, booksByAuthor } from "../../lib/GoogleAPI";
import { Author, fetchAuthor } from "../../lib/wikipediaAPI";
import { useBookStore } from "../../store/bookStore";

export default function AuthorScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const router = useRouter();
  const setSelectedBook = useBookStore((state) => state.setSelectedBook);

  const [author, setAuthor] = useState<Author | null>(null);
  const [loading, setLoading] = useState(true);
  const [books, setBooks] = useState(false);
  const [authorBooks, setAuthorBooks] = useState<Book[]>([]);
  const [booksLoading, setBooksLoading] = useState(false);

  useEffect(() => {
    fetchAuthor(name).then((data) => {
      setAuthor(data);
      setLoading(false);
    });
  }, [name]);

  async function handleBooksOpen() {
    if (!books && authorBooks.length === 0) {
      setBooksLoading(true);
      const data = await booksByAuthor(name);
      setAuthorBooks(data);
      setBooksLoading(false);
    }
    setBooks(!books);
  }

  return (
    <View className="flex-1 bg-bg">
      {loading ? (
        <ActivityIndicator color="#D4617A" size="small" className="mt-20" />
      ) : !author ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-text-hint">Author not found.</Text>
        </View>
      ) : (
        <ScrollView className="">
          {author.image ? (
            <Image
              source={{ uri: author.image }}
              style={{ width: "100%", height: 400 }}
              resizeMode="cover"
            />
          ) : (
            <View className="w-full bg-surface2 items-center justify-center pt-20 pb-5">
              <Ionicons name="person-outline" size={64} color="#5E5B6A" />
              <Text className="text-text-hint text-sm mt-3">
                No photo available
              </Text>
            </View>
          )}

          <TouchableOpacity
            className="absolute top-14 left-4 w-10 h-10 bg-black/40 rounded-full items-center justify-center"
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={20} color="#F0EEF4" />
          </TouchableOpacity>

          <View className="px-4 pt-5">
            <Text className="text-text font-bold text-3xl">{author.name}</Text>
            <View className="pt-5">
              <Text className="text-text-muted text-sm text-justify leading-relaxed">
                {author.bio}
              </Text>
            </View>
          </View>

          <View className="mx-4 mb-3 mt-5">
            <Pressable
              className="flex-row justify-between items-center py-3 border-b border-border"
              onPress={handleBooksOpen}
            >
              <Text className="text-rosa-light text-sm tracking-widest">
                BOOKS
              </Text>
              {books ? (
                <ChevronDown size={16} color="#F0C4CE" />
              ) : (
                <ChevronRight size={16} color="#F0C4CE" />
              )}
            </Pressable>

            {books && (
              <View className="pt-3 pb-10">
                {booksLoading ? (
                  <ActivityIndicator color="#D4617A" size="small" />
                ) : (
                  <FlatList
                    data={authorBooks}
                    keyExtractor={(item) => item.id}
                    numColumns={3}
                    scrollEnabled={false}
                    renderItem={({ item }) => (
                      <Pressable
                        className="flex-1 m-1"
                        onPress={() => {
                          setSelectedBook(item);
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
                            <Text className="text-text-hint text-xs text-center px-1">
                              {item.title}
                            </Text>
                          </View>
                        )}
                        <Text
                          className="text-text text-xs font-bold mt-1"
                          numberOfLines={1}
                        >
                          {item.title}
                        </Text>
                      </Pressable>
                    )}
                  />
                )}
              </View>
            )}
          </View>
        </ScrollView>
      )}
    </View>
  );
}
