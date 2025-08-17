import assets from "./assets/assets"
import ZoomImage from "./components/Cards/ZoomImage"


export default function App() {
  return (
    <div className="flex justify-center items-center h-screen bg-black">
      <ZoomImage src={assets.hoverZoom} zoomScale={2.5} className="w-[200px] h-[200px]"/>
    </div>
  )
}
