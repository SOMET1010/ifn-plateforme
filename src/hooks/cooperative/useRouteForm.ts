import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

// Schémas de validation
const stopSchema = z.object({
  order: z.number().min(1, 'L\'ordre est requis'),
  location: z.string().min(2, 'Le lieu est requis'),
  address: z.string().min(5, 'L\'adresse est requise'),
  type: z.enum(['départ', 'arrivée', 'livraison', 'collecte', 'maintenance', 'pause']),
  arrivalTime: z.string().nullable(),
  departureTime: z.string().nullable(),
  load: z.array(z.string()).optional().default([]),
  unload: z.array(z.string()).optional().default([]),
  contact: z.string().min(2, 'Le contact est requis'),
  phone: z.string().min(10, 'Le téléphone est requis'),
  status: z.enum(['pending', 'in_progress', 'completed', 'skipped', 'delayed']),
  notes: z.string().optional(),
  coordinates: z.object({
    lat: z.number(),
    lng: z.number(),
  }).optional(),
});

const incidentSchema = z.object({
  type: z.string().min(2, 'Le type d\'incident est requis'),
  description: z.string().min(5, 'La description est requise'),
  time: z.string().min(1, 'L\'heure est requise'),
  location: z.string().min(2, 'Le lieu est requis'),
  severity: z.enum(['low', 'medium', 'high']),
  resolved: z.boolean(),
  resolution: z.string().optional(),
});

const routeSchema = z.object({
  name: z.string().min(2, 'Le nom de la tournée est requis'),
  description: z.string().optional(),
  type: z.enum(['approvisionnement', 'collecte', 'livraison', 'maintenance', 'surveillance']),
  status: z.enum(['scheduled', 'active', 'completed', 'cancelled', 'delayed', 'paused']),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  driver: z.string().min(2, 'Le chauffeur est requis'),
  driverContact: z.string().min(10, 'Le contact du chauffeur est requis'),
  vehicle: z.string().min(2, 'Le véhicule est requis'),
  vehicleId: z.string().min(1, 'L\'ID du véhicule est requis'),
  phone: z.string().min(10, 'Le téléphone est requis'),
  startDate: z.string().min(1, 'La date de début est requise'),
  estimatedDuration: z.string().min(1, 'La durée estimée est requise'),
  actualDuration: z.string().optional(),
  totalDistance: z.string().min(1, 'La distance totale est requise'),
  actualDistance: z.string().optional(),
  fuelConsumption: z.string().min(1, 'La consommation de carburant est requise'),
  actualFuelConsumption: z.string().optional(),
  estimatedCost: z.number().min(0, 'Le coût estimé doit être positif'),
  actualCost: z.number().optional(),
  currency: z.string().min(3, 'La devise est requise'),
  stops: z.array(stopSchema).min(2, 'Au moins 2 arrêts sont requis'),
  weather: z.string().min(2, 'Les conditions météo sont requises'),
  traffic: z.string().min(2, 'Le trafic est requis'),
  notes: z.string().optional(),
  safetyChecks: z.object({
    preDeparture: z.boolean(),
    vehicleInspection: z.boolean(),
    documentsCheck: z.boolean(),
    emergencyKit: z.boolean(),
  }),
  incidents: z.array(incidentSchema).optional().default([]),
});

export type RouteFormData = z.infer<typeof routeSchema>;

interface UseRouteFormProps {
  item?: RouteFormData & { id?: string };
  onSubmit: (data: RouteFormData & { id: string }) => void;
}

/**
 * Hook personnalisé pour gérer la logique du formulaire de tournée
 * 
 * @param item - Données de la tournée existante (pour l'édition)
 * @param onSubmit - Fonction de callback lors de la soumission du formulaire
 * @returns Objet contenant le formulaire, l'état de soumission et les fonctions utilitaires
 */
export const useRouteForm = ({ item, onSubmit }: UseRouteFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [totalDistance, setTotalDistance] = useState(0);
  const [totalCost, setTotalCost] = useState(0);

  const form = useForm<RouteFormData>({
    resolver: zodResolver(routeSchema),
    defaultValues: {
      name: item?.name || '',
      description: item?.description || '',
      type: item?.type || 'approvisionnement',
      status: item?.status || 'scheduled',
      priority: item?.priority || 'medium',
      driver: item?.driver || '',
      driverContact: item?.driverContact || '',
      vehicle: item?.vehicle || '',
      vehicleId: item?.vehicleId || '',
      phone: item?.phone || '',
      startDate: item?.startDate || new Date().toISOString().split('T')[0],
      estimatedDuration: item?.estimatedDuration || '4h',
      actualDuration: item?.actualDuration || '',
      totalDistance: item?.totalDistance || '100 km',
      actualDistance: item?.actualDistance || '',
      fuelConsumption: item?.fuelConsumption || '15 L',
      actualFuelConsumption: item?.actualFuelConsumption || '',
      estimatedCost: item?.estimatedCost || 50000,
      actualCost: item?.actualCost,
      currency: item?.currency || 'FCFA',
      stops: item?.stops || [
        {
          order: 1,
          location: '',
          address: '',
          type: 'départ',
          arrivalTime: '',
          departureTime: '',
          load: [],
          unload: [],
          contact: '',
          phone: '',
          status: 'pending',
          notes: '',
        },
        {
          order: 2,
          location: '',
          address: '',
          type: 'arrivée',
          arrivalTime: '',
          departureTime: '',
          load: [],
          unload: [],
          contact: '',
          phone: '',
          status: 'pending',
          notes: '',
        },
      ],
      weather: item?.weather || 'Ensoleillé',
      traffic: item?.traffic || 'Modéré',
      notes: item?.notes || '',
      safetyChecks: item?.safetyChecks || {
        preDeparture: false,
        vehicleInspection: false,
        documentsCheck: false,
        emergencyKit: false,
      },
      incidents: item?.incidents || [],
    },
  });

  /**
   * Calcule la distance totale en fonction des arrêts
   */
  const calculateTotalDistance = (stops: any[]) => {
    // Logique simplifiée - à améliorer avec une vraie API de calcul de distance
    const baseDistance = stops.length * 25; // 25 km par arrêt en moyenne
    setTotalDistance(baseDistance);
    return `${baseDistance} km`;
  };

  /**
   * Calcule le coût estimé en fonction de la distance et de la consommation
   */
  const calculateEstimatedCost = (distance: string, fuelConsumption: string) => {
    const distanceValue = parseFloat(distance) || 0;
    const fuelValue = parseFloat(fuelConsumption) || 0;
    const fuelPricePerLiter = 650; // Prix du carburant en FCFA
    
    const cost = (distanceValue / 100) * fuelValue * fuelPricePerLiter;
    setTotalCost(Math.round(cost));
    return Math.round(cost);
  };

  /**
   * Gère la soumission du formulaire
   */
  const handleSubmit = async (data: RouteFormData) => {
    setIsSubmitting(true);
    try {
      const routeData = {
        ...data,
        id: item?.id || `route-${Date.now()}`,
      };
      await onSubmit(routeData);
    } catch (error) {
      console.error('Erreur lors de la soumission:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Recalculer automatiquement quand les arrêts changent
  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name === 'stops') {
        const newDistance = calculateTotalDistance(value.stops || []);
        form.setValue('totalDistance', newDistance);
      }
      if (name === 'totalDistance' || name === 'fuelConsumption') {
        const newCost = calculateEstimatedCost(
          value.totalDistance || '0',
          value.fuelConsumption || '0'
        );
        form.setValue('estimatedCost', newCost);
      }
    });
    return () => subscription.unsubscribe();
  }, [form]);

  return {
    form,
    isSubmitting,
    totalDistance,
    totalCost,
    handleSubmit: form.handleSubmit(handleSubmit),
    calculateTotalDistance,
    calculateEstimatedCost,
  };
};

