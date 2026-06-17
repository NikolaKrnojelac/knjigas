import { getUserBook, UserBook } from "@/lib/bookService";
import { useAuthStore } from "@/store/authStore";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

type Tab = "Friends" | "You";

export default function SearchScreen() {
  const [activeTab, setActiveTab] = useState<Tab>("You");
  const { user } = useAuthStore();
  const [historyItems, setHistoryItems] = useState<UserBook[]>();
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      if (user) {
        getUserBook(user.uid).then((data) => {
          const sorted = data.sort(
            (a, b) => b.dateAdded?.seconds - a.dateAdded?.seconds,
          );
          setHistoryItems(sorted);
          setLoading(false);
        });
      }
    }, [user]),
  );

  return (
    <View className="flex-1 bg-bg">
      {/*header*/}
      <View className="items-center pt-16 pb-2">
        <Text className="text-text-muted font-serif font-bold text-2xl tracking-widest">
          knjigaš
        </Text>
      </View>

      {/*tabovi*/}
      <View className="flex-row bg-surface rounded-full mx-4 mt-1 mb-3 p-1">
        <Pressable
          onPress={() => setActiveTab("Friends")}
          className={`flex-1 py-2 rounded-full items-center ${activeTab === "Friends" ? "bg-rosa" : ""}`}
        >
          <Text
            className={
              activeTab === "Friends"
                ? "text-text font-bold"
                : "text-text-muted font-bold"
            }
          >
            Friends
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setActiveTab("You")}
          className={`flex-1 py-2 rounded-full items-center ${activeTab === "You" ? "bg-rosa" : ""}`}
        >
          <Text
            className={
              activeTab === "You"
                ? "text-text font-bold"
                : "text-text-muted font-bold"
            }
          >
            You
          </Text>
        </Pressable>
      </View>

      {activeTab === "You" && (
        <ScrollView className="mx-4 mt-3">
          {loading ? (
            <ActivityIndicator size="small" color="#D4617A" className="mt-20" />
          ) : historyItems?.length === 0 ? (
            <View className="items-center justify-center flex-1">
              <Text className="text-text-hint text-lg">No Activity yet.</Text>
            </View>
          ) : (
            historyItems?.map((item) => (
              <View
                className="flex-row items-center border-b border-border gap-4 pb-3 pt-3"
                key={item.bookId}
              >
                <View className="w-8 h-8 bg-surface2 rounded-full" />

                <View className="flex-1 flex-row items-center flex-wrap gap-2">
                  <Text className="text-text-muted font-bold text-sm">You</Text>
                  {item.status && (
                    <Text className="text-text-muted text-sm">
                      {item.status === "read"
                        ? "read"
                        : item.status === "readlist"
                          ? "added to readlist"
                          : "is reading"}
                    </Text>
                  )}
                  {item.review && (
                    <Text className="text-text-muted text-sm">reviewed</Text>
                  )}

                  {item.liked && (
                    <Text className="text-text-muted text-sm">liked</Text>
                  )}

                  <Text className="text-text text-sm font-bold">
                    {item.book.title}
                  </Text>
                </View>
              </View>
            ))
          )}
        </ScrollView>
      )}

      {activeTab === "Friends" && (
        <View className="mx-4 mt-5 items-center justify-center">
          <Text className="text-text-hint text-bold text-lg">Add friends!</Text>
        </View>
      )}
    </View>
  );
}
