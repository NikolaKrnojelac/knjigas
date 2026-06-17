import { useRouter } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";
import { Book } from "../lib/GoogleAPI";
import { useBookStore } from "../store/bookStore";

interface Props {
  book: Book;
  rank?: number;
}

export default function FeaturedBook({ book, rank = 1 }: Props) {
  const router = useRouter();
  const setSelectedBook = useBookStore((state) => state.setSelectedBook);
  return (
    <Pressable
      className="mx-4 mb-6 rounded-2xl overflow-hidden flex-row items-end bg-rosa/5"
      onPress={() => {
        setSelectedBook(book);
        router.push({
          pathname: "/book/[id]",
          params: { id: book.id },
        });
      }}
    >
      <View className="flex-1 p-4 flex-row items-end gap-3">
        <Text className="text-rosa font-serif font-bold text-7xl leading-none">
          {rank}
        </Text>
        <View className="flex-1 pb-4">
          <Text
            className="text-text font-bold text-base leading-tight"
            numberOfLines={2}
          >
            {book.title}
          </Text>
          <Text className="text-text-muted text-sm mt-1">{book.author}</Text>
        </View>
      </View>

      <View className="justify-end p-2">
        <Image
          source={{ uri: book.cover ?? undefined }}
          className="w-44 h-64 rounded-lg"
        />
      </View>
    </Pressable>
  );
}
