import React from 'react';
import TireDimensionSearch from './TireDimensionSearch';

// Rétrocompatibilité : la recherche par plaque a été remplacée par la recherche par dimensions
export default function SivPlateSearch(props) {
  return <TireDimensionSearch {...props} />;
}

