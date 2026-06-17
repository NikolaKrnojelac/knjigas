import Entypo from "@expo/vector-icons/Entypo";

import {
  addBookToList,
  BookStatus,
  getBookStatus,
  removeBookFromList,
  toggleLike,
} from "@/lib/bookService";
import { useAuthStore } from "@/store/authStore";
import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Ionicons from "@expo/vector-icons/Ionicons";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { useRouter } from "expo-router";
import { ChevronDown, ChevronRight } from "lucide-react-native";

import { useEffect, useRef, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import StarRating from "react-native-star-rating-widget";
import {
  addBookToList as addBookToFirestoreList,
  BookList,
  getUsersLists,
} from "../../lib/listService";
import { useBookStore } from "../../store/bookStore";

export default function BookDetailScreen() {
  const book = useBookStore((state) => state.selectedBook);
  const { user } = useAuthStore();
  const [bookStatus, setBookStatus] = useState<BookStatus | null>(null);

  const title = book?.title ?? "";
  const author = book?.author ?? "";
  const cover = book?.cover ?? "";
  const description = book?.description ?? "";
  const rating = book?.rating?.toString() ?? "";
  const pageCount = book?.pageCount;
  const publishedDate = book?.publishedDate;
  const categories = book?.categories;

  const router = useRouter();
  const bottomSheetRef = useRef<BottomSheet>(null);
  const listsBottomSheetRef = useRef<BottomSheet>(null);

  const [fabOpen, setFabOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(true);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [read, setRead] = useState(false);
  const [like, setLike] = useState(false);
  const [readlist, setReadlist] = useState(false);
  const [readMore, setReadMore] = useState(false);
  const [userLists, setUserLists] = useState<BookList[]>([]);

  useEffect(() => {
    if (user) {
      getUsersLists(user.uid).then(setUserLists);
    }
  }, [user]);

  useEffect(() => {
    if (book && user) {
      getBookStatus(user.uid, book.id).then(setBookStatus);
    }
  }, [user, book]);

  async function handleRead() {
    if (!user || !book) return;
    const newStatus = read ? null : "read";
    setRead(!read);
    if (newStatus) {
      await addBookToList(user.uid, book, "read");

      if (readlist) {
        setReadlist(false);
      }
    } else {
      await removeBookFromList(user.uid, book.id);
    }
  }

  async function handleReadlist() {
    if (!user || !book) return;
    const newStatus = readlist ? null : "readlist";
    setReadlist(!readlist);
    if (newStatus) {
      await addBookToList(user.uid, book, "readlist");
    } else {
      await removeBookFromList(user.uid, book.id);
    }
  }

  async function handleLike() {
    if (!user || !book) return;
    setLike(!like);
    await toggleLike(user.uid, book, !like);
  }

  useEffect(() => {
    if (bookStatus) {
      setRead(bookStatus === "read");
      setReadlist(bookStatus === "readlist");
    }
  }, [bookStatus]);

  return (
    <View className="flex-1">
      <View className="flex-1 bg-bg">
        <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
          <View className="flex-row justify-between items-center mx-4 mt-20 pb-10">
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={24} color="#F0EEF4" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => bottomSheetRef.current?.expand()}>
              <Entypo name="dots-three-horizontal" size={24} color="#F0EEF4" />
            </TouchableOpacity>
          </View>

          <View className="flex-row px-4 gap-5 mb-6">
            {cover ? (
              <Image
                source={{ uri: cover }}
                style={{ width: 120, height: 180, borderRadius: 10 }}
                resizeMode="cover"
              />
            ) : (
              <View
                className="bg-surface2 rounded-xl items-center justify-center"
                style={{ width: 120, height: 180 }}
              >
                <Text className="text-text-muted text-xl text-center">
                  {title}
                </Text>
              </View>
            )}
            <View className="flex-1 gap-2">
              <Text className="text-text font-bold text-xl leading-tight">
                {title}
              </Text>
              <Pressable
                onPress={() =>
                  router.push({
                    pathname: "/author/[name]",
                    params: { name: author },
                  })
                }
              >
                <Text className="text-text-muted text-sm">{author}</Text>
              </Pressable>
              {rating && (
                <View className="flex-row items-center gap-1">
                  <Text className="text-rosa font-bold">
                    {parseFloat(rating).toFixed(1)}
                  </Text>
                  <Text className="text-rosa">★</Text>
                </View>
              )}
            </View>
          </View>

          <View className="mx-4 mb-3">
            <TouchableOpacity
              className="flex-row justify-between items-center py-3 border-b border-border"
              onPress={() => setAboutOpen(!aboutOpen)}
            >
              <Text className="text-rosa-light text-sm tracking-widest">
                ABOUT BOOK
              </Text>
              {aboutOpen ? (
                <ChevronDown size={16} color="#F0C4CE" />
              ) : (
                <ChevronRight size={16} color="#F0C4CE" />
              )}
            </TouchableOpacity>
            {aboutOpen && (
              <View className="pt-3">
                <Text
                  className="text-text-muted text-sm leading-relaxed"
                  numberOfLines={readMore ? undefined : 4}
                >
                  {description || "No description available for this book."}
                </Text>
                <TouchableOpacity onPress={() => setReadMore(!readMore)}>
                  <Text className="text-rosa-dark text-sm mt-4">
                    {readMore ? "Less details..." : "More details..."}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          <View className="mx-4 mb-3">
            <TouchableOpacity
              className="flex-row justify-between items-center py-3 border-b border-border"
              onPress={() => setDetailsOpen(!detailsOpen)}
            >
              <Text className="text-rosa-light text-sm tracking-widest">
                DETAILS
              </Text>
              {detailsOpen ? (
                <ChevronDown size={16} color="#F0C4CE" />
              ) : (
                <ChevronRight size={16} color="#F0C4CE" />
              )}
            </TouchableOpacity>

            {detailsOpen && (
              <View className="py-3 gap-2">
                {pageCount && (
                  <View className="flex-row justify-between">
                    <Text className="text-text-muted text-sm">Page count</Text>
                    <Text className="text-text-muted text-sm">{pageCount}</Text>
                  </View>
                )}

                {publishedDate && (
                  <View className="flex-row justify-between py-1">
                    <Text className="text-text-muted text-sm">Published</Text>
                    <Text className="text-text-muted text-sm">
                      {publishedDate}
                    </Text>
                  </View>
                )}

                {categories && (
                  <View className="flex-row justify-between py-1">
                    <Text className="text-text-muted text-sm">Genre</Text>
                    <Text className="text-text-muted text-sm">
                      {categories}
                    </Text>
                  </View>
                )}
              </View>
            )}
          </View>

          <View className="mx-4 mb-3">
            <TouchableOpacity
              className="flex-row justify-between items-center py-3 border-b border-border"
              onPress={() => setCommentsOpen(!commentsOpen)}
            >
              <Text className="text-rosa-light text-sm tracking-widest">
                COMMENTS
              </Text>
              {commentsOpen ? (
                <ChevronDown size={16} color="#F0C4CE" />
              ) : (
                <ChevronRight size={16} color="#F0C4CE" />
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>

        <View className="absolute bottom-14 right-6 items-end gap-3">
          {fabOpen && (
            <View className="items-end gap-3">
              <View className="flex-row items-center gap-2">
                <Text className="text-text text-sm">Read</Text>
                <TouchableOpacity
                  className="w-12 h-12 rounded-full bg-surface2 items-center justify-center"
                  onPress={handleRead}
                >
                  <FontAwesome5
                    name="book-open"
                    size={20}
                    color={read ? "#6BBFA3" : "#F0EEF4"}
                    solid={read}
                  />
                </TouchableOpacity>
              </View>
              <View className="flex-row items-center gap-2">
                <Text className="text-text text-sm">Like</Text>
                <TouchableOpacity
                  className="w-12 h-12 rounded-full bg-surface2 items-center justify-center"
                  onPress={handleLike}
                >
                  <FontAwesome5
                    name="heart"
                    size={20}
                    color={like ? "#6BBFA3" : "#F0EEF4"}
                    solid={like}
                  />
                </TouchableOpacity>
              </View>
              <View className="flex-row items-center gap-2">
                <Text className="text-text text-sm">Readlist</Text>
                <TouchableOpacity
                  className="w-12 h-12 rounded-full bg-surface2 items-center justify-center"
                  onPress={handleReadlist}
                >
                  <FontAwesome5
                    name="bookmark"
                    size={20}
                    color={readlist ? "#6BBFA3" : "#F0EEF4"}
                    solid={readlist}
                  />
                </TouchableOpacity>
              </View>
            </View>
          )}
          <TouchableOpacity
            className="w-16 h-16 rounded-full bg-teal items-center justify-center"
            onPress={() => setFabOpen(!fabOpen)}
          >
            <Text className="text-bg text-3xl">
              {fabOpen ? (
                <Ionicons name="close" size={24} color="black" />
              ) : (
                <Entypo name="plus" size={24} color="black" />
              )}
            </Text>
          </TouchableOpacity>
        </View>

        <BottomSheet
          ref={bottomSheetRef}
          index={-1}
          snapPoints={["45%"]}
          enablePanDownToClose
          enableContentPanningGesture={false}
          bottomInset={24}
          detached={true}
          style={{ marginHorizontal: 14 }}
          backgroundStyle={{ backgroundColor: "#2A2A30", borderRadius: 24 }}
          handleIndicatorStyle={{ backgroundColor: "#5E5B6A" }}
        >
          <BottomSheetView className="px-6 pt-2 gap-4">
            <View className="items-center mb-2">
              <StarRating
                rating={userRating}
                onChange={setUserRating}
                starSize={32}
                color="#D4617A"
              />
              <Text className="text-text-hint text-xs mt-1 tracking-widest">
                RATE
              </Text>
            </View>
            {["WRITE A REVIEW", "ADD TO LIST", "SHARE"].map((action) => (
              <TouchableOpacity
                key={action}
                className="py-4 border-b border-border items-center"
                onPress={
                  action === "WRITE A REVIEW"
                    ? () => {
                        bottomSheetRef.current?.close();
                        setTimeout(() => router.push("/add-review"), 300);
                      }
                    : action === "ADD TO LIST"
                      ? () => {
                          bottomSheetRef.current?.close();
                          setTimeout(
                            () => listsBottomSheetRef.current?.expand(),
                            300,
                          );
                        }
                      : undefined
                }
              >
                <Text className="text-text-muted text-sm tracking-widest">
                  {action}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              className="py-4 items-center"
              onPress={() => bottomSheetRef.current?.close()}
            >
              <Text className="text-text-muted text-sm tracking-widest">
                DONE
              </Text>
            </TouchableOpacity>
          </BottomSheetView>
        </BottomSheet>

        <BottomSheet
          ref={listsBottomSheetRef}
          index={-1}
          snapPoints={["85%"]}
          enablePanDownToClose={false}
          enableContentPanningGesture={false}
          handleComponent={null}
          detached={true}
          backgroundStyle={{ backgroundColor: "#2A2A30", borderRadius: 12 }}
          handleIndicatorStyle={{ backgroundColor: "#5E5B6A" }}
        >
          <BottomSheetView className="px-6 pt-4 flex-1">
            <View className="flex-row justify-between items-center mb-4">
              <Pressable onPress={() => listsBottomSheetRef.current?.close()}>
                <Text className="text-text-muted font-medium text-base">
                  Close
                </Text>
              </Pressable>

              <Text className="font-semibold text-text text-base">
                Add to Lists
              </Text>

              <Pressable onPress={() => listsBottomSheetRef.current?.close()}>
                <Text className="text-rosa font-medium text-base">Save</Text>
              </Pressable>
            </View>

            {userLists.length === 0 ? (
              <Text className="text-text-hint text-sm text-center mt-4">
                No lists yet. Create one!
              </Text>
            ) : (
              userLists.map((list) => (
                <Pressable
                  key={list.id}
                  className="py-3 border-b border-border"
                  onPress={async () => {
                    if (book) {
                      await addBookToFirestoreList(list.id, book);
                      listsBottomSheetRef.current?.close();
                    }
                  }}
                >
                  <Text className="text-text font-bold text-xl">
                    {list.title}
                  </Text>
                  <Text className="text-text-muted text-sm" numberOfLines={2}>
                    {list.description}
                  </Text>
                </Pressable>
              ))
            )}

            <Pressable
              className="items-center gap-2 mt-4"
              onPress={() => {
                listsBottomSheetRef.current?.close();
                setTimeout(
                  () =>
                    router.push({
                      pathname: "/add-list",
                      params: { bookId: book?.id },
                    }),
                  300,
                );
              }}
            >
              <View className="flex-row gap-2 items-center justify-center bg-rosa rounded-full p-3">
                <AntDesign name="plus" size={20} color="#F0EEF4" />
                <Text className="text-text font-bold">New List</Text>
              </View>
            </Pressable>
          </BottomSheetView>
        </BottomSheet>
      </View>
    </View>
  );
}
