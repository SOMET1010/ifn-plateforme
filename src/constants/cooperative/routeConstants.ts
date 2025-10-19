/**
 * Constantes pour le formulaire de gestion des tournées
 * 
 * Ce fichier centralise toutes les options et configurations
 * utilisées dans le formulaire de création/édition de tournées.
 */

export const ROUTE_TYPES = [
  { value: 'approvisionnement', label: 'Approvisionnement' },
  { value: 'collecte', label: 'Collecte' },
  { value: 'livraison', label: 'Livraison' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'surveillance', label: 'Surveillance' },
] as const;

export const ROUTE_STATUSES = [
  { value: 'scheduled', label: 'Planifiée' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Terminée' },
  { value: 'cancelled', label: 'Annulée' },
  { value: 'delayed', label: 'Retardée' },
  { value: 'paused', label: 'En pause' },
] as const;

export const PRIORITIES = [
  { value: 'low', label: 'Basse' },
  { value: 'medium', label: 'Moyenne' },
  { value: 'high', label: 'Élevée' },
  { value: 'urgent', label: 'Urgente' },
] as const;

export const CURRENCIES = [
  'FCFA',
  'EUR',
  'USD',
  'XOF',
] as const;

export const STOP_TYPES = [
  { value: 'départ', label: 'Départ' },
  { value: 'arrivée', label: 'Arrivée' },
  { value: 'livraison', label: 'Livraison' },
  { value: 'collecte', label: 'Collecte' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'pause', label: 'Pause' },
] as const;

export const STOP_STATUSES = [
  { value: 'pending', label: 'En attente' },
  { value: 'in_progress', label: 'En cours' },
  { value: 'completed', label: 'Terminé' },
  { value: 'skipped', label: 'Ignoré' },
  { value: 'delayed', label: 'Retardé' },
] as const;

export const WEATHER_OPTIONS = [
  'Ensoleillé',
  'Nuageux',
  'Pluie légère',
  'Pluie forte',
  'Orage',
  'Brouillard',
  'Vent fort',
] as const;

export const TRAFFIC_OPTIONS = [
  'Faible',
  'Modéré',
  'Élevé',
  'Très élevé',
  'Embouteillé',
] as const;

export const INCIDENT_TYPES = [
  'Panne mécanique',
  'Accident',
  'Retard',
  'Problème de chargement',
  'Mauvaise route',
  'Autre',
] as const;

export const SEVERITY_OPTIONS = [
  { value: 'low', label: 'Faible' },
  { value: 'medium', label: 'Moyenne' },
  { value: 'high', label: 'Élevée' },
] as const;

/**
 * Configuration par défaut pour une nouvelle tournée
 */
export const DEFAULT_ROUTE_CONFIG = {
  estimatedDuration: '4h',
  totalDistance: '100 km',
  fuelConsumption: '15 L',
  estimatedCost: 50000,
  currency: 'FCFA',
  weather: 'Ensoleillé',
  traffic: 'Modéré',
} as const;

/**
 * Configuration des contrôles de sécurité
 */
export const SAFETY_CHECKS = [
  { key: 'preDeparture', label: 'Contrôle pré-départ' },
  { key: 'vehicleInspection', label: 'Inspection du véhicule' },
  { key: 'documentsCheck', label: 'Vérification des documents' },
  { key: 'emergencyKit', label: 'Kit d\'urgence' },
] as const;

/**
 * Limites et validations
 */
export const VALIDATION_RULES = {
  minStops: 2,
  minNameLength: 2,
  minPhoneLength: 10,
  minAddressLength: 5,
  minCost: 0,
} as const;

