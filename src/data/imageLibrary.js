// Single source for content photography. Each key says what the photo shows, so a
// picture can be matched to the text beside it. Sources for assets/library are
// listed in src/assets/library/SOURCES.txt.
import healthcareWard from '../assets/hero/hero-healthcare-active.jpg';
import hotelConcierge from '../assets/hero/hero-hospitality-active.jpg';
import hotelLobby from '../assets/hero/hero-hotel-active.jpg';
import pharmaCleanroom from '../assets/hero/hero-pharma-active.jpg';
import mallCleaning from '../assets/hero/hero-retail-active.jpg';
import atriumLeaders from '../assets/hero/hero-slide-1.jpg';
import clinicalTech from '../assets/hero/hero-slide-2.jpg';
import cleanroomOps from '../assets/hero/hero-slide-3.jpg';
import plantEngineers from '../assets/hero/hero-slide-5.jpg';
import solarEngineers from '../assets/esg/esg-solar-installation.jpg';
import airportApron from '../assets/news/aviation-global-services.jpg';
import fmWorkplace from '../assets/news/world-fm-day-2026.jpg';
import safetyAudit from '../assets/qhse/qhse-safety-audit.jpg';
import groundsMower from '../assets/sectors/commercial-grounds-maintenance.jpg';
import receptionist from '../assets/sectors/commercial-receptionist.jpg';
import communityGarden from '../assets/sectors/education-garden-sustainable.jpg';
import forest from '../assets/sectors/esg-environmental-forest.jpg';
import atrium from '../assets/sectors/sector-commercial.jpg';
import dataCentreTech from '../assets/sectors/sector-data-centres.jpg';
import hospitalCorridor from '../assets/sectors/sector-healthcare.jpg';
import smartFactory from '../assets/sectors/sector-manufacturing.jpg';
import labMicroscope from '../assets/pharma/pharma-biotech-facility.jpg';
import retailCleaning from '../assets/library/retail-cleaning.jpg';
import teamHealthcare from '../assets/workforce/workforce-healthcare.jpg';
import teamHospitality from '../assets/workforce/workforce-hospitality.jpg';
import teamManufacturing from '../assets/workforce/workforce-manufacturing.jpg';
import teamDataCentres from '../assets/workforce/workforce-data-centres.jpg';
import teamAviation from '../assets/workforce/workforce-aviation.jpg';
import teamCommercial from '../assets/workforce/workforce-commercial.jpg';
import teamEducation from '../assets/workforce/workforce-education.jpg';
import teamRetail from '../assets/workforce/workforce-retail.jpg';
import electricianWiring from '../assets/library/electrician-wiring.jpg';
import switchgear from '../assets/library/switchgear.jpg';
import airportArrivals from '../assets/library/airport-arrivals.jpg';
import airportConcourse from '../assets/library/airport-concourse.jpg';
import serverAisle from '../assets/library/server-aisle.jpg';
import planting from '../assets/library/planting.jpg';
import aircraftAtGate from '../assets/library/aircraft-at-gate.jpg';
import barista from '../assets/library/barista.jpg';
import chefLine from '../assets/library/chef-line.jpg';
import dustMop from '../assets/library/dust-mop.jpg';
import disinfection from '../assets/library/disinfection.jpg';

const unsplash = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

export const img = {
  // Used where a named person has no supplied portrait
  emblem: '/assets/logo/nexaagen-emblem-hq.jpg',

  // Local photos
  healthcareWard,
  hotelConcierge,
  hotelLobby,
  pharmaCleanroom,
  mallCleaning,
  atriumLeaders,
  clinicalTech,
  cleanroomOps,
  plantEngineers,
  solarEngineers,
  airportApron,
  fmWorkplace,
  safetyAudit,
  groundsMower,
  receptionist,
  communityGarden,
  forest,
  atrium,
  dataCentreTech,
  hospitalCorridor,
  smartFactory,
  labMicroscope,
  retailCleaning,
  teamHealthcare,
  teamHospitality,
  teamManufacturing,
  teamDataCentres,
  teamAviation,
  teamCommercial,
  teamEducation,
  teamRetail,
  electricianWiring,
  switchgear,
  airportArrivals,
  airportConcourse,
  serverAisle,
  planting,
  aircraftAtGate,
  barista,
  chefLine,
  dustMop,
  disinfection,

  // Unsplash photos
  serverRacks: unsplash('1558494949-ef010cbdcc31'),
  networkCabling: unsplash('1544197150-b99a580bb7a8'),
  controlRoom: unsplash('1581092795360-fd1ca04f0952'),
  electricianPanel: unsplash('1621905251189-08b45d6a269e'),
  apprentices: unsplash('1581092160607-ee22621dd758'),
  factoryEngineer: unsplash('1581092334651-ddf26d9a09d0'),
  plantLaptop: unsplash('1581091226825-a6a2a5aee158'),
  planReview: unsplash('1581092446327-9b52bd1570c2'),
  plantPump: unsplash('1513828583688-c52646db42da'),
  drafting: unsplash('1503387762-592deb58ef4e'),
  technicalDrawings: unsplash('1581093806997-124204d9fa9d'),
  cctv: unsplash('1557597774-9d273605dfa9'),
  warehouse: unsplash('1553413077-190dd305871c'),
  recyclingBins: unsplash('1532996122724-e3c354a0b15b'),
  solarFarm: unsplash('1497435334941-8c899ee9e8e9'),
  solarPanels: unsplash('1497440001374-f26997328c1b'),
  windTurbines: unsplash('1466611653911-95081537e5b7'),
  evCharging: unsplash('1593941707882-a5bba14938c7'),
  seedling: unsplash('1542601906990-b4d3fb778b09'),
  forestCanopy: unsplash('1513836279014-a89f7a76ae86'),
  gardenPath: unsplash('1585320806297-9794b3e4eeae'),
  gardenArch: unsplash('1597151251750-070c4d764fd3'),
  dashboard: unsplash('1551288049-bebda4e38f71'),
  analytics: unsplash('1460925895917-afdab827c52f'),
  surfaceCleaning: unsplash('1585421514284-efb74c2b69ba'),
  hospitalWard: unsplash('1538108149393-fbbd81895907'),
  operatingTheatre: unsplash('1516549655169-df83a0774514'),
  hospitalExterior: unsplash('1586773860418-d37222d8fce3'),
  patientCare: unsplash('1576765608535-5f04d1e3f289'),
  hotelRoom: unsplash('1591088398332-8a7791972843'),
  resortPool: unsplash('1564501049412-61c2a3083791'),
  chef: unsplash('1577219491135-ce391730fb2c'),
  commercialKitchen: unsplash('1720414087171-d5058f5e1400'),
  saladBar: unsplash('1498837167922-ddd27525d352'),
  salad: unsplash('1540420773420-3366772f4999'),
  aircraftSunset: unsplash('1542296332-2e4473faf563'),
  aircraftTaxi: unsplash('1569154941061-e231b4725ef1'),
  aircraftCabin: unsplash('1540339832862-474599807836'),
  airportLounge: unsplash('1530521954074-e64f6810b32d'),
  towers: unsplash('1486406146926-c627a92ad1ab'),
  openOffice: unsplash('1531973576160-7125cd663d86'),
  officeLounge: unsplash('1524758631624-e2822e304c36'),
  boardroom: unsplash('1517502884422-41eaead166d4'),
  trainingRoom: unsplash('1524178232363-1fb2b075b655'),
  presentation: unsplash('1542744173-8e7e53415bb0'),
  teamBriefing: unsplash('1556761175-5973dc0f32e7'),
  mentoring: unsplash('1531482615713-2afd69097998'),
  oneToOne: unsplash('1551836022-d5d88e9218df'),
  teamMeeting: unsplash('1522071820081-009f0129c71c'),
  handshake: unsplash('1521791136064-7986c2920216'),
  handsTogether: unsplash('1582213782179-e0d53f98f2ca'),
  students: unsplash('1523240795612-9a054b0db644'),
  graduation: unsplash('1541339907198-e08756dedf3f'),
  classroom: unsplash('1577896851231-70ef18881754'),
  emptyClassroom: unsplash('1580582932707-520aed937b7b'),
  trophy: unsplash('1578269174936-2709b6aeb913'),
  documentReview: unsplash('1454165804606-c3d57bc86b40'),
  foodDonation: unsplash('1593113598332-cd288d649433'),
  conferenceHall: unsplash('1511578314322-379afb476865'),
};
