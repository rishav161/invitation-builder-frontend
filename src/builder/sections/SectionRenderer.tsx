import type { Section } from '../../types';
import HeroSection from './HeroSection';
import GallerySection from './GallerySection';
import DetailsSection from './DetailsSection';
import CTASection from './CTASection';
import CustomTextSection from './CustomTextSection';

interface SectionRendererProps {
  section: Section;
}

export default function SectionRenderer({ section }: SectionRendererProps) {
  switch (section.type) {
    case 'hero':
      return <HeroSection content={section.content} />;
    case 'gallery':
      return <GallerySection content={section.content} />;
    case 'details':
      return <DetailsSection content={section.content} />;
    case 'cta':
      return <CTASection content={section.content} />;
    case 'custom-text':
      return <CustomTextSection content={section.content} />;
    default:
      return null;
  }
}
