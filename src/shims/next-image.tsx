// Stand-in for `next/image`: renders a plain <img> with the same layout behaviour
// (`fill` covers the positioned parent; `priority` loads eagerly).
import type { CSSProperties, ImgHTMLAttributes } from 'react';

type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height'> & {
  src: string | { src: string };
  alt: string;
  width?: number | string;
  height?: number | string;
  fill?: boolean;
  priority?: boolean;
  unoptimized?: boolean;
  quality?: number;
  placeholder?: string;
  blurDataURL?: string;
};

const fillStyle: CSSProperties = { position: 'absolute', inset: 0, width: '100%', height: '100%', color: 'transparent' };

export default function Image({ src, alt, width, height, fill = false, priority = false, unoptimized: _unoptimized, quality: _quality, placeholder: _placeholder, blurDataURL: _blur, style, loading, ...rest }: ImageProps) {
  const url = typeof src === 'string' ? src : src.src;
  return <img
    src={url}
    alt={alt}
    width={fill ? undefined : width}
    height={fill ? undefined : height}
    loading={loading ?? (priority ? 'eager' : 'lazy')}
    fetchPriority={priority ? 'high' : undefined}
    decoding="async"
    style={fill ? { ...fillStyle, ...style } : { color: 'transparent', ...style }}
    {...rest}
  />;
}
