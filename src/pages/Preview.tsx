import { useParams } from 'react-router-dom';

export default function Preview() {
  const { slug } = useParams<{ slug: string }>();

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto py-8">
        <h1 className="text-2xl font-bold mb-4">Preview: {slug}</h1>
        {/* TODO: Render invitation sections */}
        <p className="text-gray-500">Invitation preview will be rendered here</p>
      </div>
    </div>
  );
}
