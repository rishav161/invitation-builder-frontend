import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Section } from '../../types';
import SectionRenderer from '../sections/SectionRenderer';

interface SortableSectionProps {
  section: Section;
}

export default function SortableSection({ section }: SortableSectionProps) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: section.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="relative group">
      <SectionRenderer section={section} />
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="p-2 bg-white rounded shadow hover:bg-gray-100">
          ⋮
        </button>
      </div>
    </div>
  );
}
