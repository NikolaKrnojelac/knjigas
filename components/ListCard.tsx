import { Image, Text, View } from "react-native";

interface ListCardBook {
  id?: string;
  cover?: string | null;
}

interface ListCardProps {
  title: string;
  description?: string;
  author?: string;
  books: ListCardBook[];
}

export default function ListCard({
  title,
  description,
  author,
  books,
}: ListCardProps) {
  return (
    <View className="mx-4 mt-2 px-2 border-b bg-surface2 border-border py-2 rounded-lg">
      <View className="flex-row items-baseline gap-2 mb-3">
        <Text className="text-text font-bold text-base">{title}</Text>
        {author && <Text className="text-text-hint text-xs">by {author}</Text>}
      </View>

      <View className="flex-row gap-2">
        {books.slice(0, 8).map((book, i) => (
          <Image
            key={i}
            source={{ uri: book.cover ?? undefined }}
            style={{ width: 40, height: 58, borderRadius: 6 }}
            resizeMode="cover"
          />
        ))}
      </View>

      {description && (
        <View className="mt-10">
          <Text className="text-text-muted text-sm leading-relaxed text-justify">
            {description}
          </Text>
        </View>
      )}
    </View>
  );
}
