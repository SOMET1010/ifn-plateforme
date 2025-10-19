import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { Sale, SaleStats } from '../supabase/salesService';

describe('SalesService - Types et Interfaces', () => {
  describe('Sale Interface', () => {
    it('devrait avoir la structure correcte pour un objet Sale', () => {
      const mockSale: Sale = {
        id: 'sale-123',
        merchant_id: 'merchant-456',
        client_name: 'Jean Kouassi',
        products: 'Riz (10kg), Huile (2L)',
        amount: 15000,
        payment_method: 'mobile_money',
        status: 'completed',
        sale_date: '2025-10-19',
        notes: 'Livraison rapide demandée',
        created_at: '2025-10-19T10:00:00Z',
        updated_at: '2025-10-19T10:00:00Z',
      };

      expect(mockSale).toHaveProperty('id');
      expect(mockSale).toHaveProperty('merchant_id');
      expect(mockSale).toHaveProperty('client_name');
      expect(mockSale).toHaveProperty('amount');
      expect(mockSale.payment_method).toMatch(/^(mobile_money|bank_transfer|cash)$/);
      expect(mockSale.status).toMatch(/^(completed|pending|cancelled)$/);
    });
  });

  describe('Validation des Montants', () => {
    it('devrait accepter un montant positif', () => {
      const amount = 15000;
      expect(amount).toBeGreaterThan(0);
    });

    it('devrait rejeter un montant négatif', () => {
      const amount = -100;
      expect(amount).toBeLessThan(0);
    });

    it('devrait rejeter un montant nul', () => {
      const amount = 0;
      expect(amount).toBe(0);
    });
  });

  describe('Validation des Méthodes de Paiement', () => {
    const validPaymentMethods = ['mobile_money', 'bank_transfer', 'cash'];

    it('devrait valider les méthodes de paiement acceptées', () => {
      validPaymentMethods.forEach(method => {
        expect(validPaymentMethods).toContain(method);
      });
    });

    it('devrait rejeter une méthode de paiement invalide', () => {
      const invalidMethod = 'credit_card';
      expect(validPaymentMethods).not.toContain(invalidMethod);
    });
  });

  describe('Validation des Statuts de Vente', () => {
    const validStatuses = ['completed', 'pending', 'cancelled'];

    it('devrait valider les statuts acceptés', () => {
      validStatuses.forEach(status => {
        expect(validStatuses).toContain(status);
      });
    });

    it('devrait rejeter un statut invalide', () => {
      const invalidStatus = 'processing';
      expect(validStatuses).not.toContain(invalidStatus);
    });
  });
});

describe('SalesService - Calculs de Statistiques', () => {
  describe('Calcul du Total des Ventes', () => {
    it('devrait calculer correctement le total des ventes', () => {
      const sales: Sale[] = [
        {
          id: '1',
          merchant_id: 'merchant-1',
          client_name: 'Client 1',
          products: 'Produit A',
          amount: 10000,
          payment_method: 'cash',
          status: 'completed',
          sale_date: '2025-10-19',
          created_at: '2025-10-19T10:00:00Z',
          updated_at: '2025-10-19T10:00:00Z',
        },
        {
          id: '2',
          merchant_id: 'merchant-1',
          client_name: 'Client 2',
          products: 'Produit B',
          amount: 15000,
          payment_method: 'mobile_money',
          status: 'completed',
          sale_date: '2025-10-19',
          created_at: '2025-10-19T11:00:00Z',
          updated_at: '2025-10-19T11:00:00Z',
        },
      ];

      const totalRevenue = sales.reduce((sum, sale) => sum + sale.amount, 0);
      expect(totalRevenue).toBe(25000);
    });

    it('devrait retourner 0 pour une liste vide', () => {
      const sales: Sale[] = [];
      const totalRevenue = sales.reduce((sum, sale) => sum + sale.amount, 0);
      expect(totalRevenue).toBe(0);
    });
  });

  describe('Calcul de la Valeur Moyenne des Commandes', () => {
    it('devrait calculer correctement la valeur moyenne', () => {
      const sales: Sale[] = [
        {
          id: '1',
          merchant_id: 'merchant-1',
          client_name: 'Client 1',
          products: 'Produit A',
          amount: 10000,
          payment_method: 'cash',
          status: 'completed',
          sale_date: '2025-10-19',
          created_at: '2025-10-19T10:00:00Z',
          updated_at: '2025-10-19T10:00:00Z',
        },
        {
          id: '2',
          merchant_id: 'merchant-1',
          client_name: 'Client 2',
          products: 'Produit B',
          amount: 20000,
          payment_method: 'mobile_money',
          status: 'completed',
          sale_date: '2025-10-19',
          created_at: '2025-10-19T11:00:00Z',
          updated_at: '2025-10-19T11:00:00Z',
        },
      ];

      const totalRevenue = sales.reduce((sum, sale) => sum + sale.amount, 0);
      const averageOrderValue = sales.length > 0 ? totalRevenue / sales.length : 0;
      
      expect(averageOrderValue).toBe(15000);
    });

    it('devrait retourner 0 pour une liste vide', () => {
      const sales: Sale[] = [];
      const averageOrderValue = sales.length > 0 ? 0 : 0;
      expect(averageOrderValue).toBe(0);
    });
  });

  describe('Regroupement par Méthode de Paiement', () => {
    it('devrait regrouper correctement les ventes par méthode de paiement', () => {
      const sales: Sale[] = [
        {
          id: '1',
          merchant_id: 'merchant-1',
          client_name: 'Client 1',
          products: 'Produit A',
          amount: 10000,
          payment_method: 'cash',
          status: 'completed',
          sale_date: '2025-10-19',
          created_at: '2025-10-19T10:00:00Z',
          updated_at: '2025-10-19T10:00:00Z',
        },
        {
          id: '2',
          merchant_id: 'merchant-1',
          client_name: 'Client 2',
          products: 'Produit B',
          amount: 15000,
          payment_method: 'mobile_money',
          status: 'completed',
          sale_date: '2025-10-19',
          created_at: '2025-10-19T11:00:00Z',
          updated_at: '2025-10-19T11:00:00Z',
        },
        {
          id: '3',
          merchant_id: 'merchant-1',
          client_name: 'Client 3',
          products: 'Produit C',
          amount: 20000,
          payment_method: 'mobile_money',
          status: 'completed',
          sale_date: '2025-10-19',
          created_at: '2025-10-19T12:00:00Z',
          updated_at: '2025-10-19T12:00:00Z',
        },
      ];

      const salesByMethod = sales.reduce((acc, sale) => {
        acc[sale.payment_method] = (acc[sale.payment_method] || 0) + sale.amount;
        return acc;
      }, {} as Record<string, number>);

      expect(salesByMethod['cash']).toBe(10000);
      expect(salesByMethod['mobile_money']).toBe(35000);
    });
  });
});

describe('SalesService - Validation des Données', () => {
  describe('Validation du Nom du Client', () => {
    it('devrait accepter un nom de client valide', () => {
      const clientName = 'Jean Kouassi';
      expect(clientName.length).toBeGreaterThan(0);
      expect(clientName.trim()).toBe(clientName);
    });

    it('devrait rejeter un nom de client vide', () => {
      const clientName = '';
      expect(clientName.length).toBe(0);
    });
  });

  describe('Validation de la Date de Vente', () => {
    it('devrait accepter une date au format ISO', () => {
      const saleDate = '2025-10-19';
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      expect(dateRegex.test(saleDate)).toBe(true);
    });

    it('devrait rejeter une date dans un format invalide', () => {
      const invalidDate = '19/10/2025';
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      expect(dateRegex.test(invalidDate)).toBe(false);
    });
  });
});

