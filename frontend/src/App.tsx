import assets from "./assets/assets"
import RadiusOnScroll from "./components/Cards/RadiusOnScroll"


function App() {


  return (
    <div className="h-[800vh] bg-gray-100 p-10">
      <RadiusOnScroll
        src={assets.image}
        className="max-w-2xl mx-auto"
      />
    </div>
  )
}

export default App
