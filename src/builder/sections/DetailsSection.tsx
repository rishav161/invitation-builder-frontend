interface DetailsSectionProps {
  content: Record<string, any>;
}

export default function DetailsSection({ content }: DetailsSectionProps) {
  return (
    <div className="p-8 bg-gray-50">
      <h2 className="text-2xl font-bold mb-4">{content.title || 'Event Details'}</h2>
      <div className="space-y-2">
        <p><strong>Date:</strong> {content.date || 'TBD'}</p>
        <p><strong>Time:</strong> {content.time || 'TBD'}</p>
        <p><strong>Location:</strong> {content.location || 'TBD'}</p>
      </div>
    </div>
  );
}
