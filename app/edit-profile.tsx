import { Book } from "@/lib/GoogleAPI";
import {
  AppUserProfile,
  getUserProfile,
  updateUserProfile,
} from "@/lib/userService";
import { useAuthStore } from "@/store/authStore";
import { useBookStore } from "@/store/bookStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { TextInput } from "react-native-gesture-handler";

export default function EditProfileScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [profile, setProfile] = useState<AppUserProfile | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);

  const favouriteBooks = useBookStore((state) => state.favouriteBooks);
  const addFavouriteBook = useBookStore((state) => state.addFavouriteBook);
  const clearFavouriteBooks = useBookStore(
    (state) => state.clearFavouriteBooks,
  );
  const removeFavouriteBook = useBookStore(
    (state) => state.removeFavouriteBook,
  );
  const setSelectedFavouriteSlot = useBookStore(
    (state) => state.setSelectedFavouriteSlot,
  );

  useEffect(() => {
    if (user) {
      getUserProfile(user.uid).then((data) => {
        if (data) {
          setProfile(data);
          setFirstName(data.firstName);
          setLastName(data.lastName);
          setBio(data.bio ?? "");
          if (data.favourites) {
            data.favourites.forEach((b, i) => addFavouriteBook(b, i));
          }
        }
      });
    }
    return () => clearFavouriteBooks();
  }, [user]);

  async function handleSave() {
    if (!user) return;
    setLoading(true);
    console.log("Saving favourites:", favouriteBooks);
    await updateUserProfile(user.uid, {
      firstName,
      lastName,
      bio,
      favourites: favouriteBooks.filter((b): b is Book => b !== null),
    });
    setLoading(false);
    router.back();
  }

  return (
    <View className="bg-bg flex-1">
      {/*header*/}
      <View className="flex-row justify-between items-center px-4 pt-20 pb-4">
        <Pressable onPress={() => router.back()}>
          <Ionicons name="chevron-back" color="#F0EEF4" size={24} />
        </Pressable>
        <Text className="text-text font-medium text-base">Edit profile</Text>
        <Pressable onPress={handleSave}>
          <Text className="font-bold text-rosa">
            {loading ? "saving..." : "Save"}
          </Text>
        </Pressable>
      </View>

      <View className="pb-40">
        <View className="items-center mt-6 mb-8">
          <View className="mx-4 flex-row gap-12 items-center justify-center">
            <Pressable className="w-20 h-20 rounded-full bg-rosa items-center justify-center">
              <Text className="font-bold text-3xl">
                {profile ? `${profile.firstName[0]}${profile.lastName[0]}` : ""}
              </Text>
            </Pressable>
          </View>
          <Pressable className="mt-3">
            <Text className="text-rosa-light text-base font-medium">
              Edit picture
            </Text>
          </Pressable>
        </View>

        <View className="px-4 gap-1">
          <View className="flex-row items-center py-4 gap-5">
            <Text className="text-text w-24 text-base">Firstname</Text>
            <TextInput
              value={firstName}
              onChangeText={setFirstName}
              className="flex-1 text-text text-sm"
              placeholderTextColor="#5E5B6A"
              placeholder="Firstname"
            />
          </View>

          <View className="flex-row items-center py-4 gap-5">
            <Text className="text-text w-24 text-base">Lastname</Text>
            <TextInput
              value={lastName}
              onChangeText={setLastName}
              className="flex-1 text-text text-sm"
              placeholder="Lastname"
              placeholderTextColor="#5E5B6A"
            />
          </View>

          <View className="flex-row items-center py-4 gap-5">
            <Text className="text-text w-24 text-base">Bio</Text>
            <TextInput
              value={bio}
              onChangeText={setBio}
              className="flex-1 text-text text-sm"
              placeholder="Bio"
              placeholderTextColor="#5E5B6A"
              multiline
              numberOfLines={3}
            />
          </View>
        </View>

        <View className="px-4 mt-8">
          <Text className="text-text-muted font-medium text-lg mb-3 mt-3">
            Favorites
          </Text>

          <View className="flex-row gap-3 mt-2">
            {[0, 1, 2, 3].map((slot) => {
              const book = favouriteBooks[slot];
              return (
                <Pressable
                  key={slot}
                  className="flex-1 relative"
                  onPress={() => {
                    setSelectedFavouriteSlot(slot);
                    router.push("/search-pick");
                  }}
                >
                  {book ? (
                    <>
                      <Image
                        source={{ uri: book.cover ?? undefined }}
                        style={{ aspectRatio: 2 / 3, borderRadius: 8 }}
                        resizeMode="cover"
                      />
                      <Pressable
                        className="absolute top-1 right-1 w-5 h-5 bg-black/60 rounded-full items-center justify-center"
                        onPress={(e) => {
                          e.stopPropagation();
                          removeFavouriteBook(slot);
                        }}
                      >
                        <Ionicons name="close" size={12} color="#F0EEF4" />
                      </Pressable>
                    </>
                  ) : (
                    <View
                      className="w-full bg-surface2 rounded-lg items-center justify-center"
                      style={{ aspectRatio: 2 / 3 }}
                    >
                      <Ionicons name="add" size={24} color="#5E5B6A" />
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>
    </View>
  );
}
