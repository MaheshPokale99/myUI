
import knobData from "./types/Buttons/IOKnob.json";

// Define the type of a knob variant based on your JSON
interface KnobVariant extends IOKnobProps {
  id: number;
  name: string;
}

const knob: KnobVariant[] = knobData as KnobVariant[];

function App() {
  

  return (
    <div className="h-[2000vh] p-10 flex flex-col gap-8">
      
    </div>
  );
}

export default App;
