"use client";
import L, { LatLng } from "leaflet";
import "leaflet-draw";
import "leaflet-draw/dist/leaflet.draw.css";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";

function DrawControl({ setCoords }: { setCoords: (coords: number[][]) => void }) {
    const map = useMap();
    const drawnItemsRef = useRef<L.FeatureGroup>(new L.FeatureGroup());

    useEffect(() => {
        const drawnItems = drawnItemsRef.current;
        map.addLayer(drawnItems);

        // @ts-ignore
        const drawControl = new L.Control.Draw({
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
                setCoords(latlngs.map((latlng: LatLng) => [latlng.lat, latlng.lng]));
            }
        }
        function onDeleted() {
            setCoords([]);
        }
        map.on((window as any).L.Draw.Event.CREATED, onCreated);
        map.on((window as any).L.Draw.Event.DELETED, onDeleted);
        return () => {
            map.off((window as any).L.Draw.Event.CREATED, onCreated);
            map.off((window as any).L.Draw.Event.DELETED, onDeleted);
        };
    }, [map, setCoords]);
    return null;
}

export default function MapLeaflet() {
    const [coords, setCoords] = useState<number[][]>([]);

    return (
        <div className="w-full max-w-3xl">
            <MapContainer
                center={[-23.55052, -46.633308]}
                zoom={13}
                style={{ height: "500px", width: "100%" }}
                whenReady={() => { }}
            >
                <TileLayer
                    attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <DrawControl setCoords={setCoords} />
            </MapContainer>
            <div className="mt-4 p-2 bg-gray-100 rounded">
                <h2 className="font-semibold mb-2">Coordenadas do polígono selecionado:</h2>
                {coords.length > 0 ? (
                    <pre className="text-xs whitespace-pre-wrap">{JSON.stringify(coords, null, 2)}</pre>
                ) : (
                    <span className="text-gray-500">Nenhum polígono selecionado.</span>
                )}
            </div>
        </div>
    );
} 