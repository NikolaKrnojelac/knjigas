import { Text, View } from "react-native";
import StarRating from "react-native-star-rating-widget";
import { HistoryItem } from "../lib/fakeHistory";

interface Props {
  item: HistoryItem;
}

export default function HistoryCard({ item }: Props) {
  return (
    <View className="flex-row items-center gap-3 py-3 border-b border-border">
      {/* Avatar */}
      <View className="w-8 h-8 bg-surface2 rounded-full" />

      {/* Tekst + zvjezdice */}
      <View className="flex-1 flex-row items-center flex-wrap gap-1">
        <Text className="text-text-muted text-sm">
          You {item.type === "rated" ? "rated" : "reviewed"}
        </Text>
        <Text className="text-text font-bold text-sm">{item.bookTitle}</Text>
        {item.type === "rated" && item.rating && (
          <StarRating
            rating={item.rating}
            onChange={() => {}}
            starSize={12}
            color="#D4617A"
          />
        )}
      </View>

      {/* Vrijeme */}
      <Text className="text-text-hint text-xs">{item.timeAgo}</Text>
    </View>
  );
}
