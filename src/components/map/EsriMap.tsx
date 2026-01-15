import { useEffect, useRef } from "react";
import Map from "@arcgis/core/Map";
import MapView from "@arcgis/core/views/MapView";
import GraphicsLayer from "@arcgis/core/layers/GraphicsLayer";
import Graphic from "@arcgis/core/Graphic";
import Point from "@arcgis/core/geometry/Point";
import Polyline from "@arcgis/core/geometry/Polyline";
import SimpleMarkerSymbol from "@arcgis/core/symbols/SimpleMarkerSymbol";
import SimpleLineSymbol from "@arcgis/core/symbols/SimpleLineSymbol";
import TextSymbol from "@arcgis/core/symbols/TextSymbol";
import type { Checkpoint } from "@/types";

interface EsriMapProps {
  checkpoints: Checkpoint[];
  center?: [number, number]; // [longitude, latitude]
  zoom?: number;
}

/**
 * ESRI ArcGIS Map component displaying route and checkpoints
 */
export function EsriMap({ checkpoints, center, zoom = 13 }: EsriMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<MapView | null>(null);
  const graphicsLayerRef = useRef<GraphicsLayer | null>(null);

  // Initialize map on mount
  useEffect(() => {
    if (!mapRef.current) return;

    const graphicsLayer = new GraphicsLayer();
    graphicsLayerRef.current = graphicsLayer;

    const map = new Map({
      basemap: "streets-navigation-vector",
      layers: [graphicsLayer],
    });

    const view = new MapView({
      container: mapRef.current,
      map: map,
      center: center ?? [72.8777, 19.076], // Default to Mumbai
      zoom: zoom,
    });

    viewRef.current = view;

    return () => {
      view.destroy();
    };
  }, []);

  // Update graphics when checkpoints change
  useEffect(() => {
    const graphicsLayer = graphicsLayerRef.current;
    if (!graphicsLayer || checkpoints.length === 0) return;

    // Clear existing graphics
    graphicsLayer.removeAll();

    // Sort checkpoints by sequence
    const sortedCheckpoints = [...checkpoints].sort(
      (a, b) => a.sequence - b.sequence
    );

    // Create polyline path
    const paths = sortedCheckpoints.map((cp) => [cp.longitude, cp.latitude]);

    // Add route polyline
    const polylineGraphic = new Graphic({
      geometry: new Polyline({
        paths: [paths],
        spatialReference: { wkid: 4326 },
      }),
      symbol: new SimpleLineSymbol({
        color: [59, 130, 246, 0.8], // Blue
        width: 4,
        style: "solid",
      }),
    });
    graphicsLayer.add(polylineGraphic);

    // Add checkpoint markers
    sortedCheckpoints.forEach((checkpoint) => {
      // Marker circle
      const pointGraphic = new Graphic({
        geometry: new Point({
          longitude: checkpoint.longitude,
          latitude: checkpoint.latitude,
        }),
        symbol: new SimpleMarkerSymbol({
          color: [59, 130, 246, 1], // Blue
          size: 24,
          outline: {
            color: [255, 255, 255],
            width: 2,
          },
        }),
      });
      graphicsLayer.add(pointGraphic);

      // Sequence number label
      const textGraphic = new Graphic({
        geometry: new Point({
          longitude: checkpoint.longitude,
          latitude: checkpoint.latitude,
        }),
        symbol: new TextSymbol({
          text: String(checkpoint.sequence),
          color: "white",
          font: {
            size: 12,
            weight: "bold",
          },
          yoffset: 0,
        }),
      });
      graphicsLayer.add(textGraphic);
    });

    // Zoom to fit all checkpoints
    if (viewRef.current && sortedCheckpoints.length > 0) {
      const centerLat =
        sortedCheckpoints.reduce((sum, cp) => sum + cp.latitude, 0) /
        sortedCheckpoints.length;
      const centerLon =
        sortedCheckpoints.reduce((sum, cp) => sum + cp.longitude, 0) /
        sortedCheckpoints.length;

      viewRef.current.goTo({
        center: [centerLon, centerLat],
        zoom: zoom,
      });
    }
  }, [checkpoints, zoom]);

  return (
    <div
      ref={mapRef}
      className="w-full h-full min-h-[400px] rounded-lg overflow-hidden"
    />
  );
}
