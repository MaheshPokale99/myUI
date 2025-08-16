import assets from "./assets/assets"
import Dock from "./components/Cards/Dock"

const items = [
  { id: 1, icon: assets.icon1, label: "Home", glowColor: "#FDC400" },
  { id: 2, icon: assets.icon2, label: "Search", glowColor: "#00FFD1" },
  { id: 3, icon: assets.icon3, label: "Settings", glowColor: "#FF6B6B" },
  { id: 4, icon: assets.icon4, label: "Profile", glowColor: "#6BFF6B" },
  { id: 5, icon: assets.icon5, label: "More", glowColor: "#6B6BFF" },
];

export default function App() {
  return (
    <div className="flex justify-center items-center h-screen bg-black">
      <Dock
        items={items}
        height={80}
        iconSize={75}
        backgroundColor="#1F1F1F"
        borderColor="#333"
        borderRadius={20}
        gap={2}
        maxScale={1.6}
      />
    </div>
  )
}
