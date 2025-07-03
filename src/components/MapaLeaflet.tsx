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

    // Determinar passo atual
    const step = !dateRange.from || !dateRange.to ? 1 : coords.length === 0 ? 2 : 3;

    return (
        <div className="w-full max-w-6xl flex flex-col md:flex-row gap-6">
            {/* Coluna esquerda: seletor de data e passo a passo */}
            <section className="md:w-1/4 w-full flex flex-col gap-4">
                <div className="bg-white rounded shadow p-4 border">
                    <h2 className="font-semibold mb-2">1. Selecione o intervalo de datas</h2>
                    <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start text-left">
                                {dateRange.from && dateRange.to
                                    ? `De: ${format(dateRange.from, "dd/MM/yyyy")} até ${format(dateRange.to, "dd/MM/yyyy")}`
                                    : "Selecione o intervalo de datas"}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent align="start" className="w-auto p-0 z-[9999]">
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
                {!(dateRange.from && dateRange.to && coords.length > 0) && (
                    <div className="bg-gray-100 rounded shadow p-3 border mt-2 text-sm">
                        <div className="flex items-center gap-2 mb-1">
                            <span className={`rounded-full w-5 h-5 flex items-center justify-center text-white text-xs font-bold ${step === 1 ? 'bg-blue-600' : 'bg-gray-300'}`}>1</span>
                            <span className={step === 1 ? 'font-bold text-blue-700' : 'text-gray-700'}>Selecione o intervalo de datas</span>
                        </div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className={`rounded-full w-5 h-5 flex items-center justify-center text-white text-xs font-bold ${step === 2 ? 'bg-blue-600' : 'bg-gray-300'}`}>2</span>
                            <span className={step === 2 ? 'font-bold text-blue-700' : 'text-gray-700'}>Selecione um polígono no mapa</span>
                        </div>
                    </div>
                )}
            </section>
            {/* Coluna central: mapa */}
            <section className="md:w-2/4 w-full flex flex-col gap-4">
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
            </section>
            {/* Coluna direita: resultado */}
            <section className="md:w-1/4 w-full flex flex-col gap-4">
                <div className="mt-0 p-2 bg-gray-100 rounded shadow border">
                    <h2 className="font-semibold mb-2">Resultado:</h2>
                    {coords.length > 0 && dateRange.from && dateRange.to ? (
                        <pre>{JSON.stringify(result, null, 2)}</pre>
                    ) : (
                        <span className="text-gray-500">Selecione o intervalo de datas e desenhe um polígono para ver o resultado.</span>
                    )}
                </div>
            </section>
        </div>
    );
} 