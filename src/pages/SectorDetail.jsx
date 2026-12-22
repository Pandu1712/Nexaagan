import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { sectorsData } from '../data/sectorsData';
import SectorWorkforceTemplate from '../components/sections/SectorWorkforceTemplate';

export default function SectorDetail() {
  const { sectorId } = useParams();

  // Normalize ID (handle data-centres/data_centres, commercial/commercial-real-estate, manufacturing/manufacturing-industry)
  const normalizedId = sectorId ? sectorId.replace(/_/g, '-') : '';
  if (normalizedId === 'healthcare') return <Navigate to="/sectors/hospitals" replace />;
  if (normalizedId === 'hospitality') return <Navigate to="/sectors/hotel-industry" replace />;
  const sector = sectorsData.find(
    (s) =>
      s.id === sectorId ||
      s.id === normalizedId ||
      (normalizedId === 'commercial-real-estate' && s.id === 'commercial') ||
      (normalizedId === 'commercial' && s.id === 'commercial-real-estate') ||
      (normalizedId === 'manufacturing' && (s.id === 'manufacturing' || s.id === 'manufacturing-industry')) ||
      (normalizedId === 'manufacturing-industry' && (s.id === 'manufacturing' || s.id === 'manufacturing-industry'))
  );

  // If sector doesn't exist, redirect to sectors overview
  if (!sector) {
    return <Navigate to="/sectors" replace />;
  }

  return <SectorWorkforceTemplate sector={sector} />;
}
