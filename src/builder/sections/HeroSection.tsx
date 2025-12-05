interface HeroSectionProps {
  content: Record<string, any>;
}

export default function HeroSection({ content }: HeroSectionProps) {
  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-12 text-center">
      <h1 className="text-4xl font-bold mb-4">{content.title || 'Hero Title'}</h1>
      <p className="text-xl">{content.subtitle || 'Hero Subtitle'}</p>
    </div>
  );
}
