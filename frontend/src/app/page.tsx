'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Event, Stats } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function Home() {
  const [events, setEvents] = useState<Event[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [selectedVenue, setSelectedVenue] = useState<string>('all');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([api.getEvents(), api.getStats()])
      .then(([eventsData, statsData]) => {
        setEvents(eventsData);
        setStats(statsData);
        setLoading(false);
      })
      .catch(() => {
        setError('Erreur lors du chargement des données');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <main className="container mx-auto p-8">
        <div className="text-center text-xl">Chargement...</div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="container mx-auto p-8">
        <div className="text-center text-xl text-red-500">{error}</div>
      </main>
    );
  }

  const filteredEvents = events.filter(e => {
    const venueMatch = selectedVenue === 'all' || e.venue === selectedVenue;
    const dateMatch = !selectedDate || e.date === format(selectedDate, 'yyyy-MM-dd');
    return venueMatch && dateMatch;
  });

  const venues = stats?.distinct_venues || [];

  const chartData = filteredEvents.map(e => ({
    name: e.name,
    litres: e.liters,
    ca: e.revenue_eur,
  }));

  return (
    <main className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">Flashboard - Événements</h1>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Total Litres</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{stats.total_liters.toFixed(1)} L</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Total CA</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{stats.total_ca.toLocaleString()} €</p>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block mb-2 font-semibold">Filtrer par lieu</label>
          <Select value={selectedVenue} onValueChange={setSelectedVenue}>
            <SelectTrigger>
              <SelectValue placeholder="Sélectionner un lieu" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les lieux</SelectItem>
              {venues.map(venue => (
                <SelectItem key={venue} value={venue}>{venue}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="block mb-2 font-semibold">Filtrer par date</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-start text-left font-normal">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {selectedDate ? format(selectedDate, 'PPP', { locale: fr }) : 'Sélectionner une date'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                locale={fr}
              />
            </PopoverContent>
          </Popover>
          {selectedDate && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setSelectedDate(undefined)}
              className="mt-2"
            >
              Réinitialiser
            </Button>
          )}
        </div>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Graphiques</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="litres" fill="#8884d8" name="Litres" />
              <Bar dataKey="ca" fill="#82ca9d" name="CA (€)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Lieu</TableHead>
                <TableHead className="text-right">Litres</TableHead>
                <TableHead className="text-right">CA (€)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEvents.map(event => (
                <TableRow key={event.id}>
                  <TableCell className="font-medium">{event.name}</TableCell>
                  <TableCell>{new Date(event.date).toLocaleDateString('fr-FR')}</TableCell>
                  <TableCell>{event.venue}</TableCell>
                  <TableCell className="text-right">{event.liters}</TableCell>
                  <TableCell className="text-right">{event.revenue_eur.toLocaleString()} €</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  );
}