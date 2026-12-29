import { Link } from 'react-router-dom'
import { CircleMarker, MapContainer, Popup, TileLayer } from 'react-leaflet'

function DestinationMap({ places }) {
  return (
    <MapContainer
      className="destination-map"
      center={[26, 15]}
      zoom={2}
      scrollWheelZoom={false}
      aria-label="Destination map"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {places.map((d) => (
        <CircleMarker
          key={d.id}
          center={d.coordinates}
          radius={8}
          pathOptions={{
            color: "#fff",
            weight: 2,
            fillColor: "#526b59",
            fillOpacity: 0.95,
          }}
        >
          <Popup>
            <Link to={`/destination/${d.id}`}>
              {d.name}, {d.country}
            </Link>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}

export default DestinationMap
