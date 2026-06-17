import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 30 }, (_, i) => currentYear - i);

export default function browseYear() {
  const router = useRouter();
  return (
    <View className="flex-1 bg-bg">
      <View className="flex-row justify-between items-center px-4 mt-20 pb-4">
        <Pressable onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#F0EEF4" />
        </Pressable>
        <Text className="text-text font-bold">Browse by year</Text>
        <View className="w-6" />
      </View>

      <ScrollView
        className="px-4"
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {YEARS.map((year) => (
          <Pressable
            key={year}
            className="flex-row items-center justify-between mt-5 border-b border-border py-1"
            onPress={() =>
              router.push({
                pathname: "/browse-year-results",
                params: { type: "year", value: year.toString() },
              })
            }
          >
            <Text className="text-text-muted text-base">{year}</Text>
            <ChevronRight size={16} color="#5E5B6A" />
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
