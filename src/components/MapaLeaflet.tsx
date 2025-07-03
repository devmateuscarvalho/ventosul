"use client";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import L, { LatLng } from "leaflet";
import "leaflet-draw";
import "leaflet-draw/dist/leaflet.draw.css";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import { DateRange } from "react-day-picker";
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
    const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({ from: undefined, to: undefined });
    const [open, setOpen] = useState(false);

    // Função para limitar o range a 15 dias
    function handleSelect(range: DateRange | undefined) {
        const newRange = { from: range?.from ?? undefined, to: range?.to ?? undefined };
        if (newRange.from && newRange.to) {
            const diff = (newRange.to.getTime() - newRange.from.getTime()) / (1000 * 60 * 60 * 24);
            if (diff > 15) {
                setDateRange({ from: newRange.from, to: undefined });
                return;
            }
        }
        setDateRange(newRange);
        // Não fecha o popover automaticamente
    }

    const result = {
        coords,
        dateRange: {
            from: dateRange.from ? format(dateRange.from, "yyyy-MM-dd") : null,
            to: dateRange.to ? format(dateRange.to, "yyyy-MM-dd") : null,
        }
    };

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
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-2">
                    <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                            <Button variant="outline" className="w-[260px] justify-start text-left">
                                {dateRange.from && dateRange.to
                                    ? `De: ${format(dateRange.from, "dd/MM/yyyy")} até ${format(dateRange.to, "dd/MM/yyyy")}`
                                    : "Selecione o intervalo de datas"}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent align="start" className="w-auto p-0">
                            <Calendar
                                mode="range"
                                selected={dateRange}
                                onSelect={handleSelect}
                                numberOfMonths={2}
                                disabled={date => {
                                    if (dateRange.from) {
                                        const maxDate = new Date(dateRange.from.getTime() + 15 * 24 * 60 * 60 * 1000);
                                        return date > maxDate;
                                    }
                                    return false;
                                }}
                                required={false}
                            />
                            <div className="flex justify-end p-2 border-t gap-2">
                                <Button variant="secondary" onClick={() => setDateRange({ from: undefined, to: undefined })}>
                                    Limpar
                                </Button>
                                <Button onClick={() => setOpen(false)}>
                                    OK
                                </Button>
                            </div>
                        </PopoverContent>
                    </Popover>
                </div>
                <h2 className="font-semibold mb-2">Coordenadas do polígono selecionado:</h2>
                {coords.length > 0 ? (
                    <pre>{JSON.stringify(result, null, 2)}</pre>
                ) : (
                    <span className="text-gray-500">Nenhum polígono selecionado.</span>
                )}
            </div>
        </div>
    );
} 