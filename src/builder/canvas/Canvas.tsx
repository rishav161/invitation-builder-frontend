import { DndContext, closestCenter } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { useBuilderStore } from '../../store/builderStore';
import SortableSection from './SortableSection';
import type { SectionType } from '../../types';

export default function Canvas() {
  const { sections, setSections, addSection } = useBuilderStore();

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = sections.findIndex((s) => s.id === active.id);
      const newIndex = sections.findIndex((s) => s.id === over.id);
      setSections(arrayMove(sections, oldIndex, newIndex));
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const type = e.dataTransfer.getData('sectionType') as SectionType;
    if (type) {
      addSection({
        id: `section-${Date.now()}`,
        type,
        order: sections.length,
        content: {},
      });
    }
  };

  return (
    <div
      className="flex-1 bg-gray-50 p-8 overflow-auto"
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
    >
      <div className="max-w-4xl mx-auto bg-white shadow-lg min-h-screen">
        {sections.length === 0 ? (
          <div className="flex items-center justify-center h-64 text-gray-400">
            Drag sections here to start building
          </div>
        ) : (
          <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={sections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
              {sections.map((section) => (
                <SortableSection key={section.id} section={section} />
              ))}
            </SortableContext>
          </DndContext>
        )}
      </div>
    </div>
  );
}
