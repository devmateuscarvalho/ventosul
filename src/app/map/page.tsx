"use client";
import dynamic from "next/dynamic";

const MapWithNoSSR = dynamic(() => import("../../components/MapaLeaflet"), { ssr: false });

export default function MapPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
            <h1 className="text-2xl font-bold mb-4">Mapa Interativo</h1>
            <MapWithNoSSR />
        </div>
    );
} 