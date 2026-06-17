import { Dimensions, View } from "react-native";
import Svg, { Path } from "react-native-svg";

const { width, height } = Dimensions.get("window");

const SHAPES = [
  { x: -20, y: 40, rotate: "20deg", color: "#D4617A", opacity: 0.3 },
  { x: width - 60, y: 20, rotate: "-15deg", color: "#9E9BAA", opacity: 0.2 },
  { x: width - 40, y: 200, rotate: "10deg", color: "#D4617A", opacity: 0.2 },
  { x: -10, y: height - 300, rotate: "-20deg", color: "#6BBFA3", opacity: 0.3 },
  {
    x: width - 80,
    y: height - 250,
    rotate: "25deg",
    color: "#D4617A",
    opacity: 0.25,
  },
  { x: 20, y: height - 150, rotate: "-10deg", color: "#9E9BAA", opacity: 0.2 },
];

function ZigZag({ x, y, rotate, color, opacity }: (typeof SHAPES)[0]) {
  return (
    <View
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: [{ rotate }],
        opacity,
      }}
    >
      <Svg width={80} height={120} viewBox="0 0 80 120">
        <Path
          d="M60 0 L80 30 L20 30 L40 60 L0 60 L20 90 L0 120"
          stroke={color}
          strokeWidth={8}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}

export default function AuthBackground() {
  return (
    <View style={{ position: "absolute", width, height }} pointerEvents="none">
      {SHAPES.map((shape, i) => (
        <ZigZag key={i} {...shape} />
      ))}
    </View>
  );
}
