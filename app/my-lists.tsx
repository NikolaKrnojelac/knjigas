import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import ListCard from "../components/ListCard";
import { BookList, deleteList, getUsersLists } from "../lib/listService";
import { useAuthStore } from "../store/authStore";

export default function MyListsScreen() {
  const router = useRouter();
  const [lists, setLists] = useState<BookList[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthStore();

  useEffect(() => {
    if (user) {
      getUsersLists(user.uid).then((data) => {
        setLists(data);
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
        <Text className="text-text font-bold text-base">My Lists</Text>
        <Pressable onPress={() => router.push("/add-list")}>
          <Ionicons name="add" size={24} color="#F0EEF4" />
        </Pressable>
      </View>

      {loading ? (
        <ActivityIndicator size="small" color="#D4617A" className="mt-20" />
      ) : lists.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-text-muted text-base">
            No lists yet. Add one!
          </Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          {lists.map((list) => (
            <Swipeable
              key={list.id}
              renderRightActions={(progress, dragX) => (
                <View className="justify-center items-center h-full px-4">
                  <Pressable
                    className="bg-rosa justify-center items-center w-20 h-20 rounded-full"
                    onPress={async () => {
                      await deleteList(list.id);
                      setLists(lists.filter((l) => l.id !== list.id));
                    }}
                  >
                    <Ionicons name="trash-outline" size={24} color="#F0EEF4" />
                  </Pressable>
                </View>
              )}
            >
              <Pressable
                onPress={() =>
                  router.push({
                    pathname: "/add-list",
                    params: { listId: list.id },
                  })
                }
              >
                <ListCard
                  title={list.title}
                  description={list.description}
                  books={list.books}
                />
              </Pressable>
            </Swipeable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
