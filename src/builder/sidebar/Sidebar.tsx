import type { SectionType } from '../../types';

const sectionTypes: { type: SectionType; label: string }[] = [
  { type: 'hero', label: 'Hero' },
  { type: 'gallery', label: 'Gallery' },
  { type: 'details', label: 'Event Details' },
  { type: 'cta', label: 'Call to Action' },
  { type: 'custom-text', label: 'Custom Text' },
];

export default function Sidebar() {
  const handleDragStart = (e: React.DragEvent, type: SectionType) => {
    e.dataTransfer.setData('sectionType', type);
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4">
      <h2 className="text-lg font-bold mb-4">Sections</h2>
      <div className="space-y-2">
        {sectionTypes.map(({ type, label }) => (
          <div
            key={type}
            draggable
            onDragStart={(e) => handleDragStart(e, type)}
            className="p-3 bg-gray-100 rounded cursor-move hover:bg-gray-200"
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
