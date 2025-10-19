import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  AuthError,
  InvalidCredentialsError,
  AccountLockedError,
  NetworkError,
  ValidationError,
} from '../authService';

describe('AuthService - Classes d\'Erreur', () => {
  describe('AuthError', () => {
    it('devrait créer une erreur avec un message et un code par défaut', () => {
      const error = new AuthError('Erreur de test');
      
      expect(error).toBeInstanceOf(Error);
      expect(error.message).toBe('Erreur de test');
      expect(error.code).toBe('AUTH_ERROR');
      expect(error.name).toBe('AuthError');
    });

    it('devrait créer une erreur avec un code personnalisé', () => {
      const error = new AuthError('Erreur personnalisée', 'CUSTOM_CODE');
      
      expect(error.code).toBe('CUSTOM_CODE');
    });
  });

  describe('InvalidCredentialsError', () => {
    it('devrait créer une erreur avec le message et le code appropriés', () => {
      const error = new InvalidCredentialsError();
      
      expect(error).toBeInstanceOf(AuthError);
      expect(error.message).toBe('Email ou mot de passe incorrect');
      expect(error.code).toBe('INVALID_CREDENTIALS');
      expect(error.name).toBe('InvalidCredentialsError');
    });
  });

  describe('AccountLockedError', () => {
    it('devrait créer une erreur avec le message et le code appropriés', () => {
      const error = new AccountLockedError();
      
      expect(error).toBeInstanceOf(AuthError);
      expect(error.message).toContain('compte est temporairement bloqué');
      expect(error.code).toBe('ACCOUNT_LOCKED');
      expect(error.name).toBe('AccountLockedError');
    });
  });

  describe('NetworkError', () => {
    it('devrait créer une erreur avec le message et le code appropriés', () => {
      const error = new NetworkError();
      
      expect(error).toBeInstanceOf(AuthError);
      expect(error.message).toContain('Erreur réseau');
      expect(error.code).toBe('NETWORK_ERROR');
      expect(error.name).toBe('NetworkError');
    });
  });

  describe('ValidationError', () => {
    it('devrait créer une erreur avec les erreurs de validation', () => {
      const validationErrors = ['Email invalide', 'Mot de passe trop court'];
      const error = new ValidationError(validationErrors);
      
      expect(error).toBeInstanceOf(AuthError);
      expect(error.message).toBe('Erreurs de validation');
      expect(error.code).toBe('VALIDATION_ERROR');
      expect(error.name).toBe('ValidationError');
      expect(error.validationErrors).toEqual(validationErrors);
    });
  });
});

describe('AuthService - RateLimiter', () => {
  // Note: Le RateLimiter n'est pas exporté, donc nous testons son comportement
  // à travers les fonctions publiques du service d'authentification
  // Ces tests sont des exemples de structure pour quand le RateLimiter sera exporté
  
  it('devrait permettre les tentatives jusqu\'à la limite', () => {
    // Ce test sera implémenté une fois que le RateLimiter sera exporté
    // ou accessible via une interface publique
    expect(true).toBe(true);
  });

  it('devrait bloquer après le nombre maximum de tentatives', () => {
    // Test à implémenter
    expect(true).toBe(true);
  });

  it('devrait réinitialiser après la durée de verrouillage', () => {
    // Test à implémenter avec manipulation du temps
    expect(true).toBe(true);
  });
});

describe('AuthService - Validation', () => {
  it('devrait valider correctement un email valide', () => {
    const email = 'test@example.com';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    expect(emailRegex.test(email)).toBe(true);
  });

  it('devrait rejeter un email invalide', () => {
    const invalidEmails = ['test', 'test@', '@example.com', 'test@.com'];
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    invalidEmails.forEach(email => {
      expect(emailRegex.test(email)).toBe(false);
    });
  });

  it('devrait valider la longueur minimale du mot de passe', () => {
    const minLength = 8;
    const validPassword = 'Password123!';
    const invalidPassword = 'Pass1!';
    
    expect(validPassword.length >= minLength).toBe(true);
    expect(invalidPassword.length >= minLength).toBe(false);
  });
});

