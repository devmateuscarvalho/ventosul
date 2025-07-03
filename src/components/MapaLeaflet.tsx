import { format } from "date-fns";
import L, { LatLng } from "leaflet";
import "leaflet-draw";
import "leaflet-draw/dist/leaflet.draw.css";
import 'leaflet-geometryutil';
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import { toast } from "sonner";

function DrawControl({ setCoords, onPolygonClear }: { setCoords: (coords: number[][]) => void, onPolygonClear?: () => void }) {
    const map = useMap();
    const drawnItemsRef = useRef<L.FeatureGroup>(new L.FeatureGroup());

    useEffect(() => {
        const drawnItems = drawnItemsRef.current;
        map.addLayer(drawnItems);

        let drawControl: any = null;
        // @ts-ignore
        drawControl = new (window as any).L.Control.Draw({
            draw: {
                polyline: false,
                rectangle: false,
                circle: false,
                marker: false,
                circlemarker: false,
                polygon: {
                    allowIntersection: false,
                    showArea: true,
                    drawError: {
                        color: '#e1e100',
                        message: '<strong>Erro:<strong> não pode cruzar!'
                    },
                    shapeOptions: {
                        color: '#97009c'
                    }
                }
            },
            edit: {
                featureGroup: drawnItems
            }
        });
        map.addControl(drawControl);

        function onCreated(event: any) {
            const layer = event.layer;
            drawnItems.addLayer(layer);
            if (layer instanceof L.Polygon) {
                const latlngsRaw = layer.getLatLngs();
                let latlngs: LatLng[] = [];
                if (Array.isArray(latlngsRaw) && Array.isArray(latlngsRaw[0])) {
                    latlngs = latlngsRaw[0] as LatLng[];
                }
                // Calcular área em m²
                // @ts-ignore
                const area = L.GeometryUtil.geodesicArea(latlngs);
                const MAX_AREA = 7000000; // 7 km²
                if (area > MAX_AREA) {
                    drawnItems.removeLayer(layer);
                    toast.error("O polígono desenhado é muito grande! Por favor, desenhe uma área menor.");
                    return;
                }
                setCoords(latlngs.map((latlng: LatLng) => [latlng.lat, latlng.lng]));
            }
        }
        function onDeleted() {
            setCoords([]);
            if (typeof onPolygonClear === 'function') {
                onPolygonClear();
            }
        }
        map.on((window as any).L.Draw.Event.CREATED, onCreated);
        map.on((window as any).L.Draw.Event.DELETED, onDeleted);
        return () => {
            map.off((window as any).L.Draw.Event.CREATED, onCreated);
            map.off((window as any).L.Draw.Event.DELETED, onDeleted);
            if (drawControl) {
                map.removeControl(drawControl);
            }
        };
    }, [map, setCoords, onPolygonClear]);
    return null;
}

export default function MapLeaflet({ setShowResult, setResult, dateRange, onPolygonClear }: { setShowResult?: (v: boolean) => void, setResult?: (v: any) => void, dateRange?: { from: Date | undefined; to: Date | undefined }, onPolygonClear?: () => void }) {
    const [coords, setCoords] = useState<number[][]>([]);
    useEffect(() => {
        const result = {
            coords,
            dateRange: {
                from: dateRange?.from ? format(dateRange.from, "yyyy-MM-dd") : null,
                to: dateRange?.to ? format(dateRange.to, "yyyy-MM-dd") : null,
            }
        };
        if (setShowResult && setResult && dateRange?.from && dateRange?.to && coords.length > 0) {
            setResult(result);
            setShowResult(true);
        }
    }, [coords, dateRange, setShowResult, setResult]);
    return (
        <div className="w-full h-full">
            <MapContainer
                center={[-14.2350, -52]}
                zoom={5.3}
                style={{ height: "100%", width: "100%" }}
                whenReady={() => { }}
            >
                <TileLayer
                    attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <DrawControl setCoords={setCoords} onPolygonClear={onPolygonClear} />
            </MapContainer>
        </div>
    );
} 