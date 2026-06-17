import ActivityGraph from "@/components/ActivityGraph";
import { getUserBook, UserBook } from "@/lib/bookService";
import { auth } from "@/lib/firebase";
import { Book } from "@/lib/GoogleAPI";
import { BookList, getUsersLists } from "@/lib/listService";
import { AppUserProfile, getUserProfile } from "@/lib/userService";
import { useAuthStore } from "@/store/authStore";
import { useBookStore } from "@/store/bookStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { useFocusEffect, useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ProfileScreen() {
  const router = useRouter();
  const [knjige, setKnjige] = useState(false);
  const bottomSheetRef = useRef<BottomSheet>(null);
  const { user } = useAuthStore();
  const [profile, setProfile] = useState<AppUserProfile | null>(null);
  const [userBooks, setUserBooks] = useState<UserBook[]>([]);
  const [lists, setLists] = useState<BookList[]>([]);

  const [favoriteBooks, setFavoriteBooks] = useState<(Book | null)[]>([
    null,
    null,
    null,
    null,
  ]);
  const setSelectedBook = useBookStore((state) => state.setSelectedBook);
  const setFavouriteBook = useBookStore((state) => state.addFavouriteBook);

  useFocusEffect(
    useCallback(() => {
      if (user) {
        getUserProfile(user.uid).then((data) => {
          if (data) {
            setProfile(data);
            if (data.favourites) {
              const favs: (Book | null)[] = [null, null, null, null];
              data.favourites.forEach((b, i) => {
                favs[i] = b;
              });
              setFavoriteBooks(favs);
              getUserBook(user.uid).then(setUserBooks);
              getUsersLists(user.uid).then(setLists);
            }
          }
        });
      }
    }, [user]),
  );

  useEffect(() => {
    if (user) {
      getUserBook(user.uid).then(setUserBooks);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      getUsersLists(user.uid).then(setLists);
    }
  }, [user]);

  const listsCount = lists.length;

  async function handleLogout() {
    try {
      await signOut(auth);
    } catch (e) {
      console.warn("Logout error", e);
    }
  }

  const readCount = userBooks.filter((b) => b.status === "read").length;
  const readlistCount = userBooks.filter((b) => b.status === "readlist").length;
  const reviewsCount = userBooks.filter(
    (b) => b.review && b.review.length > 0,
  ).length;
  const likesCount = userBooks.filter((b) => b.liked === true).length;

  const stats = [
    { label: "Books", value: readCount, route: "/my-books" },
    { label: "Lists", value: listsCount, route: "/my-lists" },
    { label: "Reviews", value: reviewsCount, route: "/my-reviews" },
    { label: "Readlist", value: readlistCount, route: "/my-readlist" },
    { label: "Likes", value: likesCount, route: "/my-likes" },
  ];

  return (
    <View className="flex-1 bg-bg">
      {/* top bar */}
      <View className="flex-row justify-between items-center px-4 pt-20 pb-4">
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#F0EEF4" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => bottomSheetRef.current?.expand()}>
          <Ionicons name="ellipsis-horizontal" size={24} color="#F0EEF4" />
        </TouchableOpacity>
      </View>
      <ScrollView
        className="flex-1 bg-bg"
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View className="mx-4 flex-row gap-12 items-center justify-center">
          <Pressable className="w-20 h-20 rounded-full bg-rosa items-center justify-center">
            <Text className="font-bold text-3xl">
              {profile ? `${profile.firstName[0]}${profile.lastName[0]}` : ""}
            </Text>
          </Pressable>
        </View>
        <View className="mx-4 mt-5 gap-2 border-b border-border pb-5 items-center justify-center">
          <Text className="text-text text-lg font-bold">
            {profile ? `${profile.firstName} ${profile.lastName}` : ""}
          </Text>
          <Text className="text-text-muted">{profile?.bio}</Text>
        </View>

        <View className="px-4 mb-5">
          <Text className="text-text-muted font-medium text-lg mb-3 mt-3">
            Favorites
          </Text>
          <View className="flex-row gap-3">
            {favoriteBooks.map((book, i) =>
              book ? (
                <Pressable
                  key={i}
                  className="flex-1"
                  onPress={() => {
                    setSelectedBook(book);
                    router.push({
                      pathname: "/book/[id]",
                      params: { id: book.id },
                    });
                  }}
                >
                  <Image
                    source={{ uri: book.cover ?? undefined }}
                    style={{ aspectRatio: 2 / 3, borderRadius: 8 }}
                    resizeMode="cover"
                  />
                </Pressable>
              ) : (
                <View
                  key={i}
                  className="flex-1 bg-surface2 rounded-lg"
                  style={{ aspectRatio: 2 / 3 }}
                />
              ),
            )}
          </View>
        </View>

        <View>
          <Text className="text-text-muted font-medium text-lg px-4 mb-1 mt-3">
            Activity
          </Text>
          <ActivityGraph userBook={userBooks} />
        </View>

        <View className="mx-4 mb-5">
          {stats.map((stat) => (
            <TouchableOpacity
              key={stat.label}
              className="flex-row justify-between items-center py-3 border-b border-border"
              onPress={() =>
                stat.route ? router.push(stat.route as any) : null
              }
            >
              <Text className="text-text-muted text-base tracking-widest">
                {stat.label}
              </Text>
              <Text className="text-text-muted text-base">{stat.value}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={["29%"]}
        enablePanDownToClose
        enableContentPanningGesture={false}
        bottomInset={24}
        detached={true}
        style={{ marginHorizontal: 14 }}
        backgroundStyle={{ backgroundColor: "#32323A", borderRadius: 24 }}
        handleIndicatorStyle={{ backgroundColor: "#5E5B6A" }}
      >
        <BottomSheetView className="px-6 pt-2 gap-2">
          {["EDIT PROFILE", "LOG OUT"].map((action) => (
            <TouchableOpacity
              key={action}
              className="py-4 border-b border-border items-center"
              onPress={
                action === "EDIT PROFILE"
                  ? () => {
                      bottomSheetRef.current?.close();
                      router.push("/edit-profile");
                    }
                  : action === "LOG OUT"
                    ? handleLogout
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
    </View>
  );
}
