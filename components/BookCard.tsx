import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { Book } from "../lib/GoogleAPI";
import { addToRecentlyViewed } from "../lib/recentlyViewed";
import { useBookStore } from "../store/bookStore";

interface Props {
  book: Book;
  onPress?: () => void;
}

export default function BookCard({ book, onPress }: Props) {
  const router = useRouter();
  const setSelectedBook = useBookStore((state) => state.setSelectedBook);

  return (
    <Pressable
      onPress={() => {
        addToRecentlyViewed(book);
        setSelectedBook(book);
        router.push({
          pathname: "/book/[id]",
          params: { id: book.id },
        });
      }}
      className="flex-1 m-1"
    >
      {book.cover ? (
        <Image
          source={{ uri: book.cover }}
          className="w-full rounded-lg"
          style={{ aspectRatio: 2 / 3 }}
          contentFit="cover"
        />
      ) : (
        <View
          className="w-full rounded-xl bg-surface2 items-center justify-center"
          style={{ aspectRatio: 2 / 3 }}
        >
          <Text className="text-text-hint text-xs text-center px-2">
            {book.title}
          </Text>
        </View>
      )}
      <Text
        className="text-text text-sm font-bold mt-1 leading-tight"
        numberOfLines={1}
      >
        {book.title}
      </Text>
      <Text className="text-text-muted text-sm mt-1" numberOfLines={1}>
        {book.author}
      </Text>
    </Pressable>
  );
}
