import FontAwesome from "@expo/vector-icons/FontAwesome";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  Text,
  View
} from "react-native";
import { deleteReview, getUserBook, UserBook } from "../lib/bookService";
import { useAuthStore } from "../store/authStore";

export default function myLists() {
  const router = useRouter();
  const [review, setReview] = useState<UserBook[]>([]);
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      getUserBook(user.uid).then((data) => {
        const withReviews = data.filter((b) => b.review && b.review.length > 0);
        setReview(withReviews);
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
        <Text className="text-text font-bold">My Reviews</Text>
        <Text className="w-6"></Text>
      </View>

      {loading ? (
        <ActivityIndicator size="small" color="#D4617A" className="mt-20" />
      ) : review.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-text-hint">No reviews yet.</Text>
        </View>
      ) : (
        <ScrollView style={{ marginBottom: 40 }}>
          {review.map((item) => (
            <Pressable
              key={item.bookId}
              className="flex-row gap-3 mx-4 py-4 border-b border-border"
            >
              {item.book.cover ? (
                <Image
                  source={{ uri: item.book.cover }}
                  style={{
                    width: 60,
                    height: 90,
                    resizeMode: "cover",
                    borderRadius: 4,
                  }}
                />
              ) : (
                <View className="bg-surface2 rounded-lg items-center justify-center">
                  <Text className="text-text-hint text-center text-xs px-1">
                    {item.book.title}
                  </Text>
                  <Pressable
                    className="absolute -top-2 -right-2 w-5 h-5 bg-rosa rounded-full items-center justify-center"
                    onPress={async () => {
                      await deleteReview(user!.uid, item.bookId);
                      setReview(review.filter((r) => r.bookId !== item.bookId));
                    }}
                  >
                    <Ionicons name="trash-outline" size={10} color="#F0EEF4" />
                  </Pressable>
                </View>
              )}

              <View className="flex-1 justify-start gap-2">
                <Text className="text-text font-bold text-xl" numberOfLines={2}>
                  {item.book.title}
                </Text>
                <Text className="text-text-muted text-sm">{item.review}</Text>
                {item.rating && (
                  <View className="flex-row items-center gap-1 mt-5">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const isFull = star <= Math.floor(item.rating!);
                      const isHalf = !isFull && star - 0.5 <= item.rating!;

                      let iconName: "star" | "star-half-full" | "star-o" =
                        "star-o";
                      let iconColor = "#9CA3AF";

                      if (isFull) {
                        iconName = "star";
                        iconColor = "#D4617A";
                      } else if (isHalf) {
                        iconName = "star-half-full";
                        iconColor = "#D4617A";
                      }

                      return (
                        <FontAwesome
                          key={star}
                          name={iconName}
                          size={10}
                          color={iconColor}
                        />
                      );
                    })}
                  </View>
                )}
              </View>
              <Pressable
                className="absolute top-3 right-0"
                onPress={async () => {
                  await deleteReview(user!.uid, item.bookId);
                  setReview(review.filter((r) => r.bookId !== item.bookId));
                }}
              >
                <Ionicons name="trash-outline" size={18} color="#5E5B6A" />
              </Pressable>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
