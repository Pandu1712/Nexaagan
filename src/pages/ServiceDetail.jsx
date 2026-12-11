import React from 'react';
import { useParams, useLocation, Navigate } from 'react-router-dom';
import { servicesData } from '../data/servicesData';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import CarbonEnergyManagementContent from '../components/services/CarbonEnergyManagementContent';
import LandscapingContent from '../components/services/LandscapingContent';
import PestControlContent from '../components/services/PestControlContent';
import FrontOfHouseContent from '../components/services/FrontOfHouseContent';
import ServiceDetailTemplate from '../components/services/ServiceDetailTemplate';

export default function ServiceDetail() {
  const { serviceId: paramServiceId } = useParams();
  const location = useLocation();
  const rawServiceId =
    paramServiceId || location.pathname.replace(/^\/+|\/+$/g, '');

  // Support all slug conventions (with or without 'and', short aliases, and legacy slugs)
  const aliasMap = {
    'front-of-house': 'front-of-house-concierge',
    'front-of-house-and-concierge': 'front-of-house-concierge',
    'workplace-experience': 'front-of-house-concierge',
    'carbon-and-energy-management': 'carbon-energy-management',
    'hard-fm-engineering': 'hvac-electrical-mechanical-maintenance',
  };
  const serviceId = aliasMap[rawServiceId] || rawServiceId;
  const normalizedId = serviceId;

  const service =
    servicesData.find((s) => s.id === normalizedId || s.id === rawServiceId) ||
    servicesData.find(
      (s) =>
        s.slugAliases &&
        (s.slugAliases.includes(normalizedId) ||
          s.slugAliases.includes(rawServiceId))
    );

  // Specialized auxiliary service views preserved for cross-links
  if (serviceId === 'pest-control') {
    const activeService = service || {
      id: 'pest-control',
      title: 'Pest Control',
    };
    return (
      <div className="w-full flex flex-col flex-1">
        <Breadcrumbs
          items={[
            { label: 'Our Services', link: '/services' },
            { label: activeService.title },
          ]}
        />
        <PestControlContent service={activeService} />
      </div>
    );
  }

  if (serviceId === 'carbon-energy-management') {
    const activeService = service || {
      id: 'carbon-energy-management',
      title: 'Carbon & Energy Management',
    };
    return (
      <div className="w-full flex flex-col flex-1">
        <Breadcrumbs
          items={[
            { label: 'Our Services', link: '/services' },
            { label: activeService.title },
          ]}
        />
        <CarbonEnergyManagementContent service={activeService} />
      </div>
    );
  }

  if (serviceId === 'landscaping') {
    const activeService = service || {
      id: 'landscaping',
      title: 'Landscaping',
    };
    return (
      <div className="w-full flex flex-col flex-1">
        <Breadcrumbs
          items={[
            { label: 'Our Services', link: '/services' },
            { label: activeService.title },
          ]}
        />
        <LandscapingContent service={activeService} />
      </div>
    );
  }

  if (normalizedId === 'front-of-house-concierge') {
    const activeService = service || {
      id: 'front-of-house-concierge',
      title: 'Front of House & Concierge',
    };
    return (
      <div className="w-full flex flex-col flex-1">
        <Breadcrumbs
          items={[
            { label: 'Our Services', link: '/services' },
            { label: activeService.title },
          ]}
        />
        <FrontOfHouseContent service={activeService} />
      </div>
    );
  }

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  // Unified 9-section detail page for all 10 core services
  return <ServiceDetailTemplate service={service} />;
}
