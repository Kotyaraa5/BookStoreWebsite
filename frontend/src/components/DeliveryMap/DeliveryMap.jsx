import React, { useState, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getDeliveryInfo } from '../../utils/delivery';
import './DeliveryMap.css';

import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const defaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = defaultIcon;

const NOVOROSSIYSK = [44.7231, 37.7709];

async function reverseGeocode(lat, lng) {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=ru`,
      { headers: { 'User-Agent': 'ReadWell/1.0' } }
    );
    const data = await response.json();
    if (data && data.display_name) {
      return data.display_name.length > 250
        ? data.display_name.slice(0, 250) + '…'
        : data.display_name;
    }
  } catch {
  }
  return null;
}

function LocationMarker({ onSelect }) {
  const [position, setPosition] = useState(null);

  useMapEvents({
    async click(e) {
      const { lat, lng } = e.latlng;
      setPosition([lat, lng]);
      const info = getDeliveryInfo(lat, lng);
      const address = await reverseGeocode(lat, lng);
      onSelect({ lat, lng, ...info, address });
    },
  });

  return position === null ? null : (
    <Marker position={position} icon={defaultIcon} />
  );
}

const DeliveryMap = ({ onLocationSelect, defaultLat, defaultLng }) => {
  const [selectedInfo, setSelectedInfo] = useState(null);

  const handleSelect = useCallback(
    (data) => {
      setSelectedInfo(data);
      onLocationSelect(data);
    },
    [onLocationSelect]
  );

  const center = defaultLat && defaultLng ? [defaultLat, defaultLng] : NOVOROSSIYSK;
  const hasMarker = !!(defaultLat && defaultLng);

  return (
    <div className="delivery-map-wrapper">
      <h4 className="delivery-map-title">Выберите точку доставки на карте</h4>
      <div className="delivery-map-container">
        <MapContainer
          center={center}
          zoom={5}
          scrollWheelZoom={true}
          className="delivery-map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {hasMarker && (
            <Marker position={[defaultLat, defaultLng]} icon={defaultIcon} />
          )}
          <LocationMarker onSelect={handleSelect} />
        </MapContainer>
      </div>

      {selectedInfo && (
        <div className="delivery-info-panel">
          <div className="delivery-info-row">
            <span className="delivery-info-label">Координаты:</span>
            <span className="delivery-info-value">
              {selectedInfo.lat.toFixed(4)}, {selectedInfo.lng.toFixed(4)}
            </span>
          </div>
          <div className="delivery-info-row">
            <span className="delivery-info-label">Расстояние от Новороссийска:</span>
            <span className="delivery-info-value">{selectedInfo.distanceKm} км</span>
          </div>
          <div className="delivery-info-row">
            <span className="delivery-info-label">Срок доставки:</span>
            <span className="delivery-info-value highlight">{selectedInfo.days} дн.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeliveryMap;
