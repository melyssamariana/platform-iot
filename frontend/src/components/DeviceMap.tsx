import { Box } from "@mui/material";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

interface Device {
  id: string;
  name: string;
  location?: string;
  data?: any;
  lastData?: any;
  lastDataTimestamp?: string;
}

function parseLatLng(location?: string): [number, number] | null {
  if (!location) return null;
  const parts = location.split(",").map(Number);
  if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
    return [parts[0], parts[1]];
  }
  return null;
}

// Corrige ícone padrão do Leaflet
const DefaultIcon = L.icon({
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function DeviceMap({ devices }: { devices: Device[] }) {
  // Default center (Brazil)
  const center: [number, number] = [-14.235004, -51.92528];
  return (
    <Box width="100%" height="100%">
      <MapContainer center={center} zoom={4} style={{ width: "100%", height: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {devices.map(device => {
          const latlng = parseLatLng(device.location);
          if (!latlng) return null;
          return (
            <Marker key={device.id} position={latlng}>
              <Popup>
                <strong>{device.name}</strong><br />
                {device.lastData ? (
                  <>
                    <pre style={{ fontSize: 12, margin: 0 }}>{JSON.stringify(device.lastData, null, 2)}</pre>
                    {device.lastDataTimestamp && (
                      <div style={{ fontSize: 12, marginTop: 4 }}>
                        <b>Timestamp:</b> {new Date(device.lastDataTimestamp).toLocaleString()}
                      </div>
                    )}
                  </>
                ) : (
                  <span>Sem dados</span>
                )}
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </Box>
  );
}
