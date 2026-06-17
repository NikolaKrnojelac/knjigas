import { UserBook } from "@/lib/bookService";
import { Text, View } from "react-native";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

interface Props {
  userBook: UserBook[];
}

function generateFakeActivity() {
  return MONTHS.map(() => Math.floor(Math.random() * 15));
}

function getColor(count: number) {
  if (count === 0) return "#2A2A30";
  if (count <= 3) return "#8B3A50";
  if (count <= 7) return "#D4617A";
  return "#F0C4CE";
}

const activity = generateFakeActivity();

export default function ActivityGraph({ userBook }: Props) {
  const currentYear = new Date().getFullYear();

  const countsByMonths = MONTHS.map((_, monthIndex) => {
    return userBook.filter((b) => {
      if (!b.dateAdded?.seconds) return false;
      const date = new Date(b.dateAdded.seconds * 1000);
      return (
        date.getFullYear() === currentYear &&
        date.getMonth() === monthIndex &&
        b.status === "read"
      );
    }).length;
  });

  return (
    <View className="mx-4 mb-6 rounded-lg border-b border-border py-5">
      <View className="flex-row justify-between">
        {MONTHS.map((month, i) => (
          <View key={i} className="items-center gap-1">
            <View
              style={{
                width: 22,
                height: 22,
                borderRadius: 4,
                backgroundColor: getColor(countsByMonths[i]),
              }}
            />
            <Text className="text-text-muted" style={{ fontSize: 9 }}>
              {month}
            </Text>
          </View>
        ))}
      </View>
      <View className="flex-row items-center gap-2 mt-10">
        <Text className="text-text-muted text-xs">Less</Text>
        {["#2A2A30", "#8B3A50", "#D4617A", "#F0C4CE"].map((color, i) => (
          <View
            key={i}
            style={{
              width: 14,
              height: 14,
              borderRadius: 3,
              backgroundColor: color,
            }}
          />
        ))}
        <Text className="text-text-muted text-xs">More</Text>
      </View>
    </View>
  );
}
