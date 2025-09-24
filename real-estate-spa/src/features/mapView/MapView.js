import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { selectProcessed } from '../listings/listingsSlice';

// Fix default marker icons in CRA
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';
L.Icon.Default.mergeOptions({ iconUrl, iconRetinaUrl, shadowUrl });

export default function MapView() {
	const items = useSelector(selectProcessed).map(item => ({ ...item, lat: item.address?.location[0], lng: item.address?.location[1] }));

	const markers = useMemo(
		() => items.filter(x => Number.isFinite(x.lat) && Number.isFinite(x.lng)),
		[items]
	);

	// Default to US center if no points
	const center = markers.length
		? [markers[0].lat, markers[0].lng]
		: [39.8283, -98.5795];

	return (
		<div className="map">
			<MapContainer center={center} zoom={markers.length ? 10 : 4} style={{ height: '100%', width: '100%' }}>
				<TileLayer
					attribution='&copy; OpenStreetMap'
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
				/>
				{markers.map(m => (
					<Marker key={m._id} position={[m.lat, m.lng]}>
						<Popup>
							<div style={{ minWidth: 180 }}>
								<div style={{ fontWeight: 600 }}>{m.address?.formattedAddress || 'Unknown address'}</div>
								<div>{m.price ? `$${m.userData?.askingPrice?.toLocaleString()}` : ''}</div>
								<div style={{ color: '#9aa3af' }}>{m.zillowData?.dateSold ? 'SOLD' : ''}</div>
							</div>
						</Popup>
					</Marker>
				))}
			</MapContainer>
		</div>
	);
}