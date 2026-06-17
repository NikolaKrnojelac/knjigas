import { getUserBook, UserBook } from "@/lib/bookService";
import { useAuthStore } from "@/store/authStore";
import { useBookStore } from "@/store/bookStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

export default function myReadlist() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [readlist, setReadlist] = useState<UserBook[]>([]);
  const setSelectedBook = useBookStore((state) => state.setSelectedBook);
  const [loading, setLoading] = useState(true);
  const [books, setBooks] = useState<UserBook[]>([]);

  useEffect(() => {
    if (user) {
      getUserBook(user.uid).then((data) => {
        setBooks(data.filter((b) => b.status === "readlist"));
        setLoading(false);
      });
    }
  }, [user]);

  return (
    <View className="flex-1 bg-bg">
      <View className="flex-row justify-between items-center px-4 mt-20 pb-4">
        <Pressable onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#F0EEF4" />
        </Pressable>
        <Text className="text-text font-bold">My Readlist</Text>
        <View className="w-6" />
      </View>

      {loading ? (
        <ActivityIndicator size="small" color="#D4617A" className="mt-20" />
      ) : books.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-text-hint">Readlist is empty.</Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ marginBottom: 40 }}>
          <View className="flex-row flex-wrap px-4 pt-4 gap-2">
            {books.map((item) => (
              <Pressable
                key={item.bookId}
                style={{ width: "23.5%", marginBottom: 12 }}
                onPress={() => {
                  setSelectedBook(item.book);
                  router.push({
                    pathname: "/book/[id]",
                    params: { id: item.bookId },
                  });
                }}
              >
                {item.book.cover ? (
                  <Image
                    source={{ uri: item.book.cover }}
                    style={{ aspectRatio: 2 / 3, borderRadius: 8 }}
                    resizeMode="cover"
                  />
                ) : (
                  <View className="bg-surface2 items-center justify-center rounded-lg">
                    <Text className="text-center text-xs px-1">
                      {item.book.title}
                    </Text>
                  </View>
                )}
                <Text
                  className="text-text-muted text-sm font-bold mt-1"
                  numberOfLines={1}
                >
                  {item.book.title}
                </Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}
