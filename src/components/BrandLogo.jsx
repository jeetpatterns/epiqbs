import epiqLogoLight from '../assets/epiq-logo-light.png';
import epiqLogoDark from '../assets/epiq-logo-dark.png';

export default function BrandLogo({ variant = 'light', size = 'md' }) {
  const isDark = variant === 'dark';
  const heightClass = size === 'lg' ? 'h-16 sm:h-18' : 'h-11 sm:h-12';

  return (
    <img
      src={isDark ? epiqLogoDark : epiqLogoLight}
      alt="EPIQ Business Solutions — Work together... Grow together"
      className={`${heightClass} w-auto object-contain select-none`}
    />
  );
}
