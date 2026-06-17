import { useBookStore } from "@/store/bookStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { ScrollView, TextInput } from "react-native-gesture-handler";
import { createList, getList, updateList } from "../lib/listService";
import { useAuthStore } from "../store/authStore";

type Tabs = "Public" | "Private";

export default function newListScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<Tabs>("Private");

  const { bookId, listId } = useLocalSearchParams<{
    bookId: string;
    listId: string;
  }>();
  const isEditing = !!listId;
  useEffect(() => {
    if (listId) {
      getList(listId).then((data) => {
        if (data) {
          setTitle(data.title);
          setDescription(data.description);
          setActiveTab(data.isPrivate ? "Private" : "Public");
          data.books.forEach((b) => addPickedBook(b));
        }
      });
    } else if (bookId && selectedBook) {
      addPickedBook(selectedBook);
    }
    return () => clearPickedBook();
  }, []);

  const selectedBook = useBookStore((state) => state.selectedBook);
  const pickedBooks = useBookStore((state) => state.pickedBooks);
  const addPickedBook = useBookStore((state) => state.addPickedBooks);
  const clearPickedBook = useBookStore((state) => state.clearPickedBooks);
  const removePickedBook = useBookStore((state) => state.removePickedBook);

  useEffect(() => {
    if (bookId && selectedBook) addPickedBook(selectedBook);
    return () => clearPickedBook();
  }, []);

  async function handleSave() {
    if (!user || !title.trim()) return;
    setLoading(true);
    if (isEditing && listId) {
      await updateList(
        listId,
        title,
        description,
        activeTab === "Private",
        pickedBooks,
      );
    } else {
      await createList(
        user.uid,
        title,
        description,
        activeTab === "Private",
        pickedBooks,
      );
    }
    setLoading(false);
    router.back();
  }

  return (
    <View className="flex-1 bg-bg">
      <View className="flex-row justify-between items-center mx-4 mt-20 pb-10">
        <Pressable onPress={() => router.back()}>
          <Text className="text-text-muted font-semibold">Cancel</Text>
        </Pressable>
        <Text className="font-bold text-text">New List</Text>
        <Pressable onPress={handleSave} disabled={loading}>
          <Text className="text-rosa font-bold">
            {loading ? "saving..." : "Save"}
          </Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ marginBottom: 40 }}>
        <View className="mx-4 mt-6">
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Add List name..."
            placeholderTextColor="#5E5B6A"
            className="text-text text-3xl font-bold text-center py-4 border-b border-border"
          />
        </View>

        <View className="mx-4 mt-4">
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Add description..."
            placeholderTextColor="#5E5B6A"
            className="text-text-muted text-base py-4 border-b border-border"
            multiline
            numberOfLines={4}
          />
        </View>

        <View className="mx-4 mt-6">
          <View className="flex-row justify-between items-center">
            <Text className="text-text-muted text-xl font-bold mb-3">
              Books
            </Text>
            <Pressable
              onPress={() =>
                router.push({
                  pathname: "./search-pick",
                  params: { returnTo: "add-list" },
                })
              }
            >
              <Text className="text-teal font-bold">Add Book</Text>
            </Pressable>
          </View>
          <View className="flex-row flex-wrap gap-2 mt-2">
            {pickedBooks.map((book) => (
              <View key={book.id} className="relative">
                <Image
                  source={{ uri: book.cover ?? undefined }}
                  style={{ width: 70, height: 105, borderRadius: 6 }}
                  resizeMode="cover"
                />
                <Pressable
                  className="absolute top-1 right-1 w-5 h-5 bg-black/60 rounded-full items-center justify-center"
                  onPress={() => removePickedBook(book.id)}
                >
                  <Ionicons name="close" size={12} color="#F0EEF4" />
                </Pressable>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
      <View className="flex-row bg-surface rounded-full p-1 self-center mb-20">
        <Pressable
          onPress={() => setActiveTab("Public")}
          className={`w-24 py-2 rounded-full items-center ${activeTab === "Public" ? "bg-rosa" : ""}`}
        >
          <Text
            className={
              activeTab === "Public" ? "text-text font-bold" : "text-text-muted"
            }
          >
            Public
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setActiveTab("Private")}
          className={`w-24 py-2 rounded-full items-center ${activeTab === "Private" ? "bg-rosa" : ""}`}
        >
          <Text
            className={
              activeTab === "Private"
                ? "text-text font-bold"
                : "text-text-muted"
            }
          >
            Private
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
