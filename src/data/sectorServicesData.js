// Sector images
import sectorCommercialImg from '../assets/sectors/sector-commercial.jpg';
import sectorDataCentresImg from '../assets/sectors/sector-data-centres.jpg';
import sectorEducationImg from '../assets/sectors/sector-education.jpg';
import sectorHealthcareImg from '../assets/sectors/sector-healthcare.jpg';
import sectorManufacturingImg from '../assets/sectors/sector-manufacturing.jpg';
import sectorRetailImg from '../assets/sectors/sector-retail.jpg';
import aviationServicesImg from '../assets/news/aviation-global-services.jpg';
import hotelLuxuryLobbyImg from '../assets/hotel/hotel-grand-luxury-lobby.jpg';

export const sectorServicesData = [
  {
    id: 'data-centres',
    title: 'Data Centres',
    description: 'Maximising business continuity and minimizing times of disruption.',
    image: sectorDataCentresImg,
    link: '/sectors/data-centres',
  },
  {
    id: 'aviation',
    title: 'Aviation',
    description: 'Seamless terminal operations and services, including passenger and cargo handling.',
    image: aviationServicesImg,
    link: '/sectors/aviation',
  },
  {
    id: 'education',
    title: 'Education',
    description: 'Enriching the environment where learning and development thrive.',
    image: sectorEducationImg,
    link: '/sectors/education',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    description: 'Maintaining efficient plants and production lines for the manufacturing industry.',
    image: sectorManufacturingImg,
    link: '/sectors/manufacturing-industry',
  },
  {
    id: 'commercial',
    title: 'Commercial',
    description: 'Optimised workplace environments for increased productivity and retention.',
    image: sectorCommercialImg,
    link: '/sectors/commercial',
  },
  {
    id: 'retail',
    title: 'Retail',
    description: 'Inspiring your retail environment so your customers and consumers expect to find it.',
    image: sectorRetailImg,
    link: '/sectors/commercial-real-estate',
  },
  {
    id: 'hospitality',
    title: 'Hospitality',
    description: 'Creating the right first impression for welcome and memorable experiences.',
    image: hotelLuxuryLobbyImg,
    link: '/services/workplace-experience',
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    description: 'Supporting clinical teams so they can be focused on patient wellbeing.',
    image: sectorHealthcareImg,
    link: '/sectors/healthcare',
  },
];

export default sectorServicesData;

