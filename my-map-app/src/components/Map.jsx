import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

export default function Map({ center, places }) {
  const mapStyle = { height: "500px", width: "100%" };

  return (
    <MapContainer
      center={[center.lat, center.lon]}
      zoom={15}
      style={mapStyle}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      {places.map((place, idx) => (
        <Marker key={idx} position={[place.lat, place.lon]}>
          <Popup>{place.name || "Unnamed place"}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
