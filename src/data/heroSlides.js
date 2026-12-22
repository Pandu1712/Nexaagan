import { sectorsData } from './sectorsData';

export const heroSlides = sectorsData.map(({ id, title, service, heroImage }, index) => ({
  id,
  number: String(index + 1).padStart(2, '0'),
  badge: title,
  service,
  primaryCta: { url: '/sectors/' + id },
  image: heroImage,
  imageAlt: title,
}));

export default heroSlides;
