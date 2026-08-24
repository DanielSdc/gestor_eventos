"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Evento } from "../interfaces/evento.interface";

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

function formatFecha(fecha: string) {
  const [year, month, day] = fecha.slice(0, 10).split("-");
  return `${day}/${month}/${year}`;
}

export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const initialSearch = searchParams.get("search") || "";
  
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [busqueda, setBusqueda] = useState(initialSearch);
  const [isOpen, setIsOpen] = useState(false); 

  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [fecha, setFecha] = useState("");
  const [ubicacion, setUbicacion] = useState("");
  const [precio, setPrecio] = useState("");
  const [publicado, setPublicado] = useState(false);

  const fetchEventos = async (search = "") => {
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);

      const res = await fetch(`${API_URL}/eventos?${params.toString()}`);
      const data = await res.json();
      setEventos(data);
    } catch (error) {
      console.error("Error al traer los eventos:", error);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      fetchEventos(busqueda);
      if (busqueda) {
        router.push(`/?search=${encodeURIComponent(busqueda)}`);
      } else {
        router.push(`/`);
      }
    }, 300);

    return () => clearTimeout(delay);
  }, [busqueda, router]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_URL}/eventos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          titulo,
          descripcion,
          fecha,
          ubicacion,
          precio: Number(precio),
          publicado,
          organizador_id: 1, // ID hardcodeada 
        }),
      });

      if (res.ok) {
        setIsOpen(false); 
        setTitulo("");
        setDescripcion("");
        setFecha("");
        setUbicacion("");
        setPrecio("");
        setPublicado(false);
        
        fetchEventos(busqueda); 
      } else {
        alert("Error al crear el evento. Revisa los datos.");
      }
    } catch (error) {
      console.error("Error en la petición POST:", error);
    }
  };

  return (
    <main className="container mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Eventos</h1>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button>Crear evento</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Registrar Nuevo Evento</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div>
                <Label htmlFor="titulo">Título</Label>
                <Input 
                  id="titulo" 
                  value={titulo} 
                  onChange={(e) => setTitulo(e.target.value)} 
                  required 
                />
              </div>
              <div>
                <Label htmlFor="descripcion">Descripción</Label>
                <Input 
                  id="descripcion" 
                  value={descripcion} 
                  onChange={(e) => setDescripcion(e.target.value)} 
                />
              </div>
              <div>
                <Label htmlFor="fecha">Fecha</Label>
                <Input 
                  id="fecha" 
                  type="date" 
                  value={fecha} 
                  onChange={(e) => setFecha(e.target.value)} 
                  required 
                />
              </div>
              <div>
                <Label htmlFor="ubicacion">Ubicación</Label>
                <Input 
                  id="ubicacion" 
                  value={ubicacion} 
                  onChange={(e) => setUbicacion(e.target.value)} 
                  required 
                />
              </div>
              <div>
                <Label htmlFor="precio">Precio ($)</Label>
                <Input 
                  id="precio" 
                  type="number" 
                  value={precio} 
                  onChange={(e) => setPrecio(e.target.value)} 
                  required 
                />
              </div>
              <div className="flex items-center space-x-2 py-2">
                <Label htmlFor="publicado">¿Evento publicado?</Label>
                <input 
                  type="checkbox" 
                  id="publicado" 
                  checked={publicado} 
                  onChange={(e) => setPublicado(e.target.checked)} 
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                  />
              </div>
              <Button type="submit" className="w-full">Guardar Evento</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mb-8 max-w-md">
        <Input 
          type="text" 
          placeholder="Buscar por título" 
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {eventos.length === 0 ? (
          <p className="text-gray-500">No se encontraron eventos.</p>
        ) : (
          eventos.map((evento) => (
            <Card key={evento.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900">{evento.titulo}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  <strong className="text-gray-900">Fecha: </strong> {formatFecha(evento.fecha)}
                </p>
                <p className="text-sm text-gray-600">
                  <strong className="text-gray-900">Ubicacion: </strong> {evento.ubicacion}
                </p>
                <p className="text-sm text-gray-600 mb-2">{evento.descripcion}</p>
                <p className="font-bold text-green-600">${evento.precio}</p>
                <div className="pt-1">
                  <span className={`inline-block px-2 py-1 text-xs font-semibold rounded ${
                    evento.publicado ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}>
                    {evento.publicado ? "Publicado" : "No publicado"}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </main>
  );
}