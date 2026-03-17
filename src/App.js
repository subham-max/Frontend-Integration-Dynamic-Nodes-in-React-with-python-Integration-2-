import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div className="h-screen w-screen flex overflow-hidden bg-gradient-to-tr from-[#8100ff] via-[#090014] to-[#090014] text-gray-200 font-sans">
      <div className="flex-1 flex flex-col h-full relative">
        <PipelineToolbar />
        <div className="flex-1 relative">
          <PipelineUI />
        </div>
        <SubmitButton />
      </div>
    </div>
  );
}

export default App;
