import { Image, Pressable, Text, View } from "react-native";
import StarRating from "react-native-star-rating-widget";

export interface Review {
  id: string;
  book_title: string;
  book_author: string;
  book_cover: string;
  reviewText: string;
  rating: number;
}

interface Props {
  review: Review;
}

export default function ReviewBook({ review }: Props) {
  return (
    <Pressable className="flex-row mx-4 gap-3 py-3 border-b border-border">
      <Image
        source={{ uri: review.book_cover }}
        className="w-24 h-32 rounded-lg"
        resizeMode="cover"
      />
      <View className="flex-1 justify-between">
        <View>
          <Text className="text-text font-bold text-lg">
            {review.book_title}
          </Text>
          <Text
            className="text-text-muted leading-relaxed text-sm"
            numberOfLines={3}
          >
            {review.reviewText}
          </Text>
        </View>
        <StarRating
          rating={review.rating}
          onChange={() => {}}
          starSize={14}
          color="#D4617A"
          style={{ marginTop: 4 }}
        />
      </View>
    </Pressable>
  );
}
