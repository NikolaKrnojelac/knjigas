import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import StarRating from "react-native-star-rating-widget";
import { addReview } from "../lib/bookService";
import { useAuthStore } from "../store/authStore";
import { useBookStore } from "../store/bookStore";

export default function addReviewScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const book = useBookStore((state) => state.selectedBook);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSave() {
    if (!user || !book) return;
    setLoading(true);
    await addReview(user.uid, book, rating, review);
    setLoading(false);
    router.back();
  }

  return (
    <View className="flex-1 bg-bg">
      <View className="flex-row justify-between items-center mx-4 mt-20 pb-10">
        <Pressable onPress={() => router.back()}>
          <Text className="text-text-muted font-semibold">Cancel</Text>
        </Pressable>
        <Text className="font-bold text-text">Review</Text>
        <Pressable onPress={handleSave} disabled={loading}>
          <Text className="text-rosa font-bold">
            {loading ? "saving..." : "Save"}
          </Text>
        </Pressable>
      </View>

      <View className="px-4 items-center border-b border-border py-6">
        <Text className="text-text font-bold text-xl text-center">
          {book?.title}
        </Text>
      </View>

      <View className="items-center border-b border-border py-6">
        <Text className="text-text-muted tracking-widest text-lg">RATE</Text>
        <StarRating
          rating={rating}
          onChange={setRating}
          starSize={28}
          color="#D4617A"
        />
      </View>

      <TextInput
        value={review}
        onChangeText={setReview}
        placeholder="Add review..."
        placeholderTextColor="#5E5B6A"
        className="flex-1 text-text text-base px-6 pt-6"
        multiline
        textAlignVertical="top"
      />
    </View>
  );
}
