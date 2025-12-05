import { useParams } from 'react-router-dom';
import Sidebar from '../builder/sidebar/Sidebar';
import Canvas from '../builder/canvas/Canvas';

export default function Builder() {
  const { invitationId } = useParams<{ invitationId: string }>();

  return (
    <div className="h-screen flex flex-col">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Invitation Builder</h1>
        <div className="flex gap-2">
          <button className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
            Preview
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Save
          </button>
        </div>
      </header>
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <Canvas />
      </div>
    </div>
  );
}
