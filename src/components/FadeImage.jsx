import { useEffect, useId, useRef, useState } from 'react';

/** Image that fades in once loaded (image transition). */
export default function FadeImage({ src, alt = '', className = '', ...rest }) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    setLoaded(false);
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, [src]);

  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      className={`${className} transition-opacity duration-700 motion-reduce:transition-none ${loaded ? 'opacity-100' : 'opacity-0'}`}
      {...rest}
    />
  );
}

/** Decorative stand-in shown when an item has no image. Not content. */
export function GeometricPlaceholder({ className = '' }) {
  const gradientId = `portfolio-gradient-${useId().replace(/:/g, '')}`;
  return (
    <svg className={className} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C9F36A" />
          <stop offset="0.52" stopColor="#8D83FF" />
          <stop offset="1" stopColor="#FF795E" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${gradientId})`} />
      <circle cx="68" cy="38" r="25" fill="none" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.2" />
      <circle cx="68" cy="38" r="17" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.7" />
      <rect x="18" y="50" width="30" height="30" rx="2" fill="#FFFFFF" fillOpacity="0.78" transform="rotate(-12 33 65)" />
      <line x1="0" y1="100" x2="100" y2="0" stroke="#202033" strokeOpacity="0.25" strokeWidth="0.7" />
    </svg>
  );
}
