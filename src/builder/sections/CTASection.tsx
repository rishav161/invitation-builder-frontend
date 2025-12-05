interface CTASectionProps {
  content: Record<string, any>;
}

export default function CTASection({ content }: CTASectionProps) {
  return (
    <div className="p-8 bg-blue-600 text-white text-center">
      <h2 className="text-2xl font-bold mb-4">{content.title || 'RSVP Now'}</h2>
      <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100">
        {content.buttonText || 'Confirm Attendance'}
      </button>
    </div>
  );
}
