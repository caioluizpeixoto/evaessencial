
import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  src?: string;
  hint?: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages;
