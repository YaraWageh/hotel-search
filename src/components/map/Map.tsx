'use client';

import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useHotels } from '@/hooks/useHotels';
import { useSearchStore } from '@/store/useSearchStore';
import { useState, useEffect } from 'react';
import { useDebounce } from '@/hooks/useDebounce';

// Fix leaflet default icon issue in Next.js
const defaultIcon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    tooltipAnchor: [16, -28],
    shadowSize: [41, 41]
});

// Create an active (highlighted) icon
const activeIcon = L.icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    iconRetinaUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    tooltipAnchor: [16, -28],
    shadowSize: [41, 41]
});

// Component to handle map events and bounds sync
function MapEvents() {
    const setMapBounds = useSearchStore(state => state.setMapBounds);
    const [internalBounds, setInternalBounds] = useState<L.LatLngBounds | null>(null);
    const debouncedBounds = useDebounce(internalBounds, 800);

    useEffect(() => {
        if (debouncedBounds) {
            setMapBounds({
                north: debouncedBounds.getNorth(),
                east: debouncedBounds.getEast(),
                south: debouncedBounds.getSouth(),
                west: debouncedBounds.getWest(),
            });
        }
    }, [debouncedBounds, setMapBounds]);

    useMapEvents({
        moveend: (e) => {
            setInternalBounds(e.target.getBounds());
        },
        zoomend: (e) => {
            setInternalBounds(e.target.getBounds());
        }
    });

    return null;
}

export default function Map() {
    const { data } = useHotels();
    const hoveredHotelId = useSearchStore(state => state.hoveredHotelId);
    const setHoveredHotelId = useSearchStore(state => state.setHoveredHotelId);
    const hotels = data?.pages.flatMap((page) => page.hotels) || [];

    return (
        <div className="w-full h-full z-0 relative rounded-2xl overflow-hidden">
            <MapContainer
                center={[40.7128, -74.0060]}
                zoom={11}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={true}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                />
                <MapEvents />
                {hotels.map((hotel) => (
                    <Marker
                        key={hotel.id}
                        position={[hotel.location.lat, hotel.location.lng]}
                        icon={hoveredHotelId === hotel.id ? activeIcon : defaultIcon}
                        eventHandlers={{
                            mouseover: () => setHoveredHotelId(hotel.id),
                            mouseout: () => setHoveredHotelId(null),
                        }}
                        zIndexOffset={hoveredHotelId === hotel.id ? 1000 : 0}
                    >
                        <Popup>
                            <div className="text-center font-sans">
                                <strong className="block mb-1">{hotel.name}</strong>
                                <span className="text-blue-600 font-bold">${hotel.pricePerNight} / night</span>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}
