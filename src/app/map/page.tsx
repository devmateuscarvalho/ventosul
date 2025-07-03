"use client";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Toaster } from "sonner";

const MapWithNoSSR = dynamic(() => import("../../components/MapaLeaflet"), { ssr: false });

export default function MapPage() {
    const [showResult, setShowResult] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({ from: undefined, to: undefined });
    const [open, setOpen] = useState(false);

    // Função para limitar o range a 15 dias
    function handleSelect(range: any) {
        const newRange = { from: range?.from ?? undefined, to: range?.to ?? undefined };
        if (newRange.from && newRange.to) {
            const diff = (newRange.to.getTime() - newRange.from.getTime()) / (1000 * 60 * 60 * 24);
            if (diff > 15) {
                setDateRange({ from: newRange.from, to: undefined });
                return;
            }
        }
        setDateRange(newRange);
    }

    return (
        <div className="fixed top-16 left-0 w-full h-[calc(100vh-64px)] flex">
            {/* Painel lateral */}
            <aside className="w-80 bg-white shadow-lg z-20 flex flex-col p-4 h-full">
                <div className="bg-white rounded shadow p-4 border mb-4">
                    <h2 className="font-semibold mb-2">1. Selecione o intervalo de data</h2>
                    <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start text-left">
                                {dateRange.from && dateRange.to
                                    ? `De: ${format(dateRange.from, "dd/MM/yyyy")} até ${format(dateRange.to, "dd/MM/yyyy")}`
                                    : "Selecione o intervalo de data"}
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
                {/* Passo a passo visual */}
                {(
                    !dateRange.from ||
                    !dateRange.to ||
                    !result ||
                    !result.coords ||
                    result.coords.length === 0
                ) && (
                        <div className="bg-gray-100 rounded shadow p-3 border mt-2 text-sm">
                            <div className="flex items-center gap-2 mb-1">
                                <span className={`rounded-full w-5 h-5 flex items-center justify-center text-white text-xs font-bold ${!dateRange.from || !dateRange.to ? 'bg-blue-600' : 'bg-gray-300'}`}>1</span>
                                <span className={!dateRange.from || !dateRange.to ? 'font-bold text-blue-700' : 'text-gray-700'}>Selecione o intervalo de datas</span>
                            </div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className={`rounded-full w-5 h-5 flex items-center justify-center text-white text-xs font-bold ${(dateRange.from && dateRange.to && (!result || !result.coords || result.coords.length === 0)) ? 'bg-blue-600' : 'bg-gray-300'}`}>2</span>
                                <span className={(dateRange.from && dateRange.to && (!result || !result.coords || result.coords.length === 0)) ? 'font-bold text-blue-700' : 'text-gray-700'}>Selecione um polígono no mapa</span>
                            </div>
                        </div>
                    )}
                {/* ... outros filtros futuros ... */}
            </aside>
            {/* Mapa ocupa o resto */}
            <section className="flex-1 relative h-full w-full p-0 m-0">
                <div className="absolute inset-0">
                    <MapWithNoSSR setShowResult={setShowResult} setResult={setResult} dateRange={dateRange} onPolygonClear={() => setResult(null)} />
                </div>
                {/* Modal de resultado */}
                {showResult && result && (
                    <div className="fixed bottom-8 right-8 bg-white shadow-lg rounded p-4 z-999 min-w-[320px] max-w-[90vw]">
                        <h2 className="font-semibold mb-2">Resultado</h2>
                        <pre className="text-xs whitespace-pre-wrap">{JSON.stringify(result, null, 2)}</pre>
                        <button className="mt-2 text-blue-600 hover:underline" onClick={() => setShowResult(false)}>Fechar</button>
                    </div>
                )}
                <Toaster position="top-center" richColors offset={72} />
            </section>
        </div>
    );
} 