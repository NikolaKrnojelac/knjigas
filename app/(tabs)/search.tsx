import { addToRecentlyViewed, getRecentlyViewed } from "@/lib/recentlyViewed";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useFocusEffect, useRouter } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { Book, searchBooks } from "../../lib/GoogleAPI";
import { useBookStore } from "../../store/bookStore";

export default function SearchScreen() {
  const router = useRouter();
  const setSelectedBook = useBookStore((state) => state.setSelectedBook);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [recentBooks, setRecentBooks] = useState<Book[]>([]);

  useFocusEffect(
    useCallback(() => {
      getRecentlyViewed().then((data) => {
        setRecentBooks(data);
      });
    }, []),
  );
  useEffect(() => {
    if (!query.trim()) {
      setSearched(false);
      setResults([]);
      return;
    }

    const timeout = setTimeout(() => {
      handleSearch();
    }, 500);

    return () => clearTimeout(timeout);
  }, [query]);

  async function handleSearch() {
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    const data = await searchBooks(query);
    setResults(data);
    setLoading(false);
  }

  function handleBookPress(book: Book) {
    setSelectedBook(book);
    addToRecentlyViewed(book);
    router.push({
      pathname: "/book/[id]",
      params: { id: book.id },
    });
  }

  const Browse_By_Rute: Record<string, string> = {
    Year: "browse-year",
    Genre: "browse-genre",
    Author: "browse-author",
    Rating: "browse-rating",
    "Page count": "browse-page_count",
    Publisher: "browse-publisher",
  };

  return (
    <View className="flex-1 bg-bg">
      <View className="items-center pt-20 pb-2">
        <Text className="text-text-muted font-serif font-bold text-2xl tracking-widest">
          knjigaš
        </Text>
      </View>

      <View className="mx-4 mb-4">
        <TextInput
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            if (text == "") {
              setSearched(false);
              setResults([]);
            }
          }}
          placeholder="Search books, authors..."
          placeholderTextColor="#5E5B6A"
          returnKeyType="search"
          className="w-full h-14 border border-border rounded-full px-6 bg-surface text-text"
        />
        {query.length > 0 && (
          <Pressable
            className="absolute right-2 top-4 justify-center px-2"
            onPress={() => {
              setQuery("");
              setSearched(false);
              setResults([]);
            }}
          >
            <Ionicons name="close-circle" size={22} color="#5E5B6A" />
          </Pressable>
        )}
      </View>

      {loading && (
        <ActivityIndicator color="#D4617A" size="large" className="mt-10" />
      )}

      {!loading && searched && (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 32 }}
          ListEmptyComponent={
            <Text className="text-text-hint text-center mt-10">
              No results found.
            </Text>
          }
          renderItem={({ item }) => (
            <Pressable
              className="flex-row gap-3 py-3 border-b border-border"
              onPress={() => handleBookPress(item)}
            >
              {item.cover ? (
                <Image
                  source={{ uri: item.cover }}
                  style={{ width: 50, height: 75, borderRadius: 6 }}
                  resizeMode="cover"
                />
              ) : (
                <View
                  className="bg-surface2 rounded-md items-center justify-center"
                  style={{ width: 50, height: 75 }}
                >
                  <Text className="text-text-hint text-xs text-center px-1">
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
      )}

      {!loading && !searched && (
        <View className="mx-4">
          <Text className="text-text-muted font-bold text-2xl mt-3">
            Browse by
          </Text>

          {Object.keys(Browse_By_Rute).map((item) => (
            <Pressable
              key={item}
              className="flex-row items-center justify-between mt-5 border-b border-border py-1"
              onPress={() => router.push(Browse_By_Rute[item] as any)}
            >
              <Text className="text-text-hint text-base">{item}</Text>
              <ChevronRight size={16} color="#5E5B6A" />
            </Pressable>
          ))}

          <View className="mt-6">
            <Text className="text-text-muted font-bold text-2xl mb-4">
              Recently viewed
            </Text>

            <View className="flex-row flex-wrap gap-3">
              {recentBooks.map((book) => (
                <Pressable
                  key={book.id}
                  onPress={() => {
                    setSelectedBook(book);
                    router.push({
                      pathname: "/book/[id]",
                      params: { id: book.id },
                    });
                  }}
                  style={{ width: "31%", marginBottom: 12 }}
                >
                  {book.cover ? (
                    <Image
                      source={{ uri: book.cover }}
                      style={{
                        width: "100%",
                        aspectRatio: 2 / 3,
                        borderRadius: 8,
                      }}
                      resizeMode="cover"
                    />
                  ) : (
                    <View className="bg-surface2 items-center justify-center rounded-lg aspect-[2/3] w-full p-2">
                      <Text
                        className="text-center text-[10px] text-text"
                        numberOfLines={3}
                      >
                        {book.title}
                      </Text>
                    </View>
                  )}

                  <Text
                    className="text-text text-xs font-bold mt-1.5"
                    numberOfLines={2}
                  >
                    {book.title}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      )}
    </View>
  );
}
