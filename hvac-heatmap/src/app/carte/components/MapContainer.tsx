'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { CommuneProperties, FilterState } from '@/lib/odwb/types';

interface MapContainerProps {
  geojsonUrl: string;
  onCommuneSelect: (commune: CommuneProperties | null) => void;
  filters: FilterState;
  colorMetric: 'score' | 'pct_fg';
}

export function MapContainer({
  geojsonUrl,
  onCommuneSelect,
  filters,
  colorMetric,
}: MapContainerProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const [hoveredCommune, setHoveredCommune] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Configuration de l'échelle de couleurs
  const getColorExpression = useCallback(() => {
    const property =
      colorMetric === 'score' ? 'score_opportunite' : 'pct_labels_fg';

    return [
      'interpolate',
      ['linear'],
      ['get', property],
      0,
      '#2166ac', // Bleu foncé
      20,
      '#67a9cf', // Bleu clair
      40,
      '#d1e5f0', // Bleu très clair
      50,
      '#f7f7f7', // Neutre
      60,
      '#fddbc7', // Orange très clair
      80,
      '#ef8a62', // Orange
      100,
      '#b2182b', // Rouge foncé
    ];
  }, [colorMetric]);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    // Initialisation de la carte
    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: {
        version: 8,
        sources: {
          osm: {
            type: 'raster',
            tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
            tileSize: 256,
            attribution: '© OpenStreetMap contributors',
          },
        },
        layers: [
          {
            id: 'osm',
            type: 'raster',
            source: 'osm',
            minzoom: 0,
            maxzoom: 19,
          },
        ],
      },
      center: [4.8, 50.3], // Centre de la Wallonie
      zoom: 8,
      minZoom: 7,
      maxZoom: 14,
    });

    map.current.addControl(new maplibregl.NavigationControl(), 'top-right');
    map.current.addControl(new maplibregl.ScaleControl(), 'bottom-right');

    map.current.on('load', async () => {
      if (!map.current) return;

      try {
        // Chargement du GeoJSON des communes
        const response = await fetch(geojsonUrl);
        const geojson = await response.json();

        // Ajout de la source
        map.current.addSource('communes', {
          type: 'geojson',
          data: geojson,
          generateId: true,
        });

        // Couche de remplissage (choroplèthe)
        map.current.addLayer({
          id: 'communes-fill',
          type: 'fill',
          source: 'communes',
          paint: {
            'fill-color': getColorExpression() as maplibregl.ExpressionSpecification,
            'fill-opacity': [
              'case',
              ['boolean', ['feature-state', 'hover'], false],
              0.9,
              0.7,
            ],
          },
        });

        // Couche de contours
        map.current.addLayer({
          id: 'communes-outline',
          type: 'line',
          source: 'communes',
          paint: {
            'line-color': [
              'case',
              ['boolean', ['feature-state', 'selected'], false],
              '#1d4ed8', // Bleu vif pour sélection
              '#374151', // Gris foncé par défaut
            ],
            'line-width': [
              'case',
              ['boolean', ['feature-state', 'selected'], false],
              3,
              1,
            ],
          },
        });

        // Couche des labels (noms des communes)
        map.current.addLayer({
          id: 'communes-labels',
          type: 'symbol',
          source: 'communes',
          minzoom: 9,
          layout: {
            'text-field': ['get', 'nom'],
            'text-size': 11,
            'text-anchor': 'center',
          },
          paint: {
            'text-color': '#1f2937',
            'text-halo-color': '#ffffff',
            'text-halo-width': 1.5,
          },
        });

        setIsLoaded(true);

        // Gestion du survol
        let hoveredId: number | null = null;

        map.current.on('mousemove', 'communes-fill', (e) => {
          if (!map.current || !e.features || e.features.length === 0) return;

          if (hoveredId !== null) {
            map.current.setFeatureState(
              { source: 'communes', id: hoveredId },
              { hover: false }
            );
          }

          hoveredId = e.features[0].id as number;
          map.current.setFeatureState(
            { source: 'communes', id: hoveredId },
            { hover: true }
          );

          const props = e.features[0].properties as CommuneProperties;
          setHoveredCommune(props.nom);

          map.current.getCanvas().style.cursor = 'pointer';
        });

        map.current.on('mouseleave', 'communes-fill', () => {
          if (!map.current) return;

          if (hoveredId !== null) {
            map.current.setFeatureState(
              { source: 'communes', id: hoveredId },
              { hover: false }
            );
          }
          hoveredId = null;
          setHoveredCommune(null);
          map.current.getCanvas().style.cursor = '';
        });

        // Gestion du clic (sélection)
        let selectedId: number | null = null;

        map.current.on('click', 'communes-fill', (e) => {
          if (!map.current || !e.features || e.features.length === 0) return;

          // Désélectionner l'ancienne commune
          if (selectedId !== null) {
            map.current.setFeatureState(
              { source: 'communes', id: selectedId },
              { selected: false }
            );
          }

          // Sélectionner la nouvelle commune
          selectedId = e.features[0].id as number;
          map.current.setFeatureState(
            { source: 'communes', id: selectedId },
            { selected: true }
          );

          const props = e.features[0].properties as CommuneProperties;
          onCommuneSelect(props);
        });
      } catch (error) {
        console.error('Error loading GeoJSON:', error);
      }
    });

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, [geojsonUrl, onCommuneSelect, getColorExpression]);

  // Mise à jour des filtres
  useEffect(() => {
    if (!map.current || !isLoaded) return;

    // Appliquer le filtre de score minimum
    const filterExpression: maplibregl.FilterSpecification = [
      '>=',
      ['get', 'score_opportunite'],
      filters.scoreMin,
    ];

    map.current.setFilter('communes-fill', filterExpression);
    map.current.setFilter('communes-outline', filterExpression);
  }, [filters, isLoaded]);

  // Mise à jour de la métrique de couleur
  useEffect(() => {
    if (!map.current || !isLoaded) return;

    map.current.setPaintProperty(
      'communes-fill',
      'fill-color',
      getColorExpression() as maplibregl.ExpressionSpecification
    );
  }, [colorMetric, isLoaded, getColorExpression]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="w-full h-full" />

      {/* Indicateur de chargement */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 bg-opacity-75">
          <div className="text-gray-600">Chargement de la carte...</div>
        </div>
      )}

      {/* Tooltip au survol */}
      {hoveredCommune && (
        <div className="absolute top-4 right-20 bg-white px-3 py-2 rounded shadow-md text-sm font-medium z-10">
          {hoveredCommune}
        </div>
      )}
    </div>
  );
}
