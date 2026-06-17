import ListCard from "@/components/ListCard";
import { FAKE_LISTS } from "@/lib/fakeLists";
import { FlashList } from "@shopify/flash-list";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import BookCard from "../../components/BookCard";
import ReviewCard from "../../components/BookReview";
import FeaturedBook from "../../components/FeaturedBook";
import { Book, fetchPopularBooks } from "../../lib/GoogleAPI";
import { FAKE_REVIEWS } from "../../lib/fakeReviews";

type Tab = "books" | "reviews" | "lists";

export default function HomeScreen() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("books");

  const router = useRouter();

  useEffect(() => {
    fetchPopularBooks()
      .then((data) => setBooks(data))
      .finally(() => setLoading(false));
  }, []);

  const featured = books[0];
  const grid = books.slice(1);

  return (
    <ScrollView
      className="flex-1 bg-bg"
      contentContainerStyle={{ paddingBottom: 32 }}
    >
      {/* Header */}
      <View className="items-center pt-16 pb-2">
        <Text className="text-text-muted font-serif font-bold text-2xl tracking-widest">
          knjigaš
        </Text>
      </View>

      {/* Tab switcher */}
      <View className="flex-row bg-surface rounded-full mx-4 mt-1 mb-3 p-1">
        <Pressable
          onPress={() => setActiveTab("books")}
          className={`flex-1 py-2 rounded-full items-center ${activeTab === "books" ? "bg-rosa" : ""}`}
        >
          <Text
            className={
              activeTab === "books"
                ? "text-text font-bold"
                : "text-text-muted font-bold"
            }
          >
            Books
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setActiveTab("reviews")}
          className={`flex-1 py-2 rounded-full items-center ${activeTab === "reviews" ? "bg-rosa" : ""}`}
        >
          <Text
            className={
              activeTab === "reviews"
                ? "text-text font-bold"
                : "text-text-muted font-bold"
            }
          >
            Reviews
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setActiveTab("lists")}
          className={`flex-1 py-2 rounded-full items-center ${activeTab === "lists" ? "bg-rosa" : ""}`}
        >
          <Text
            className={
              activeTab === "lists"
                ? "text-text font-bold"
                : "text-text-muted font-bold"
            }
          >
            Lists
          </Text>
        </Pressable>
      </View>

      {loading && (
        <ActivityIndicator color="#D4617A" size="large" className="mt-10" />
      )}

      {/* Books tab */}
      {!loading && activeTab === "books" && featured && (
        <>
          <Text className="text-text-muted font-bold text-2xl px-4 mb-3 mt-2">
            Popular this week
          </Text>
          <FeaturedBook book={featured} rank={1} />
        </>
      )}

      {!loading && activeTab === "books" && grid.length > 0 && (
        <View style={{ minHeight: 2 }} className="mx-4">
          <FlashList
            data={grid}
            keyExtractor={(item) => item.id}
            numColumns={3}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <View className="p-1">
                <BookCard book={item} />
              </View>
            )}
          />
        </View>
      )}

      {/* Reviews tab */}
      {activeTab === "reviews" && (
        <View className="">
          <Text className="text-text-muted font-bold text-2xl px-4 mb-3 mt-2">
            Popular this week
          </Text>
          {FAKE_REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </View>
      )}

      {/* Lists tab */}
      {activeTab === "lists" && (
        <View className="">
          <Text className="text-text-muted font-bold text-2xl px-4 mb-3 mt-2">
            Popular this week
          </Text>
          {FAKE_LISTS.map((list) => (
            <ListCard
              key={list.id}
              title={list.title}
              author={list.author}
              description={list.description}
              books={list.books}
            />
          ))}
        </View>
      )}
    </ScrollView>
  );
}
