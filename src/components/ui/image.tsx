import { Image as ExpoImage } from 'expo-image';
import type { ComponentProps } from 'react';
import { withUniwind } from 'uniwind';

const Image = withUniwind(ExpoImage);

type ImageProps = ComponentProps<typeof Image>;

export { Image, type ImageProps };
