"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Circle, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { business } from "@/data/business";

const center = [business.coordinates.lat, business.coordinates.lng];

const markerIcon = L.divIcon({
  className: "",
  html: `<span style="display:block;width:16px;height:16px;border-radius:9999px;background:#f9701c;border:3px solid white;box-shadow:0 0 0 2px rgba(0,0,0,0.25);"></span>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

export default function ServiceAreaMap() {
  return (
    <MapContainer
      center={center}
      zoom={8}
      scrollWheelZoom={false}
      className="h-full w-full"
      aria-label={`Carte de la zone d'intervention autour d'${business.address.city}`}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Circle
        center={center}
        radius={business.serviceRadiusKm * 1000}
        pathOptions={{ color: "#f9701c", fillColor: "#f9701c", fillOpacity: 0.12, weight: 2 }}
      />
      <Marker position={center} icon={markerIcon}>
        <Popup>
          {business.name}
          <br />
          {business.address.city}
        </Popup>
      </Marker>
    </MapContainer>
  );
}
