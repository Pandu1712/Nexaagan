import { sectorsData } from './sectorsData';

export const sectorServicesData = sectorsData.map(({ id, title, tagline, heroImage }) => ({
  id, title, description: tagline, image: heroImage, link: '/sectors/' + id,
}));

export default sectorServicesData;
