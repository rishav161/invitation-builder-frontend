interface CustomTextSectionProps {
  content: Record<string, any>;
}

export default function CustomTextSection({ content }: CustomTextSectionProps) {
  return (
    <div className="p-8">
      <div className="prose max-w-none">
        {content.text || 'Add your custom text here...'}
      </div>
    </div>
  );
}
