interface GallerySectionProps {
  content: Record<string, any>;
}

export default function GallerySection({ content }: GallerySectionProps) {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">{content.title || 'Gallery'}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {/* TODO: Map images */}
        <div className="aspect-square bg-gray-200 rounded"></div>
      </div>
    </div>
  );
}
