import { describe, it, expect } from 'vitest';

describe('Validations - Utilitaires de Validation', () => {
  describe('Validation d\'Email', () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    it('devrait valider un email standard', () => {
      const email = 'utilisateur@example.com';
      expect(emailRegex.test(email)).toBe(true);
    });

    it('devrait valider un email avec sous-domaine', () => {
      const email = 'utilisateur@mail.example.com';
      expect(emailRegex.test(email)).toBe(true);
    });

    it('devrait valider un email avec chiffres', () => {
      const email = 'user123@example456.com';
      expect(emailRegex.test(email)).toBe(true);
    });

    it('devrait rejeter un email sans @', () => {
      const email = 'utilisateurexample.com';
      expect(emailRegex.test(email)).toBe(false);
    });

    it('devrait rejeter un email sans domaine', () => {
      const email = 'utilisateur@';
      expect(emailRegex.test(email)).toBe(false);
    });

    it('devrait rejeter un email sans extension', () => {
      const email = 'utilisateur@example';
      expect(emailRegex.test(email)).toBe(false);
    });

    it('devrait rejeter un email avec espaces', () => {
      const email = 'utilisateur @example.com';
      expect(emailRegex.test(email)).toBe(false);
    });
  });

  describe('Validation de Numéro de Téléphone Ivoirien', () => {
    const ivoirianPhoneRegex = /^(\+225|00225|0)?[0-9]{10}$/;

    it('devrait valider un numéro avec indicatif +225', () => {
      const phone = '+2250123456789';
      expect(ivoirianPhoneRegex.test(phone)).toBe(true);
    });

    it('devrait valider un numéro avec indicatif 00225', () => {
      const phone = '002250123456789';
      expect(ivoirianPhoneRegex.test(phone)).toBe(true);
    });

    it('devrait valider un numéro local avec 0', () => {
      const phone = '00123456789';
      expect(ivoirianPhoneRegex.test(phone)).toBe(true);
    });

    it('devrait valider un numéro de 10 chiffres sans préfixe', () => {
      const phone = '0123456789';
      expect(ivoirianPhoneRegex.test(phone)).toBe(true);
    });

    it('devrait rejeter un numéro trop court', () => {
      const phone = '012345';
      expect(ivoirianPhoneRegex.test(phone)).toBe(false);
    });

    it('devrait rejeter un numéro avec lettres', () => {
      const phone = '01234ABCDE';
      expect(ivoirianPhoneRegex.test(phone)).toBe(false);
    });
  });

  describe('Validation de Mot de Passe', () => {
    const validatePassword = (password: string) => {
      const minLength = 8;
      const hasUpperCase = /[A-Z]/.test(password);
      const hasLowerCase = /[a-z]/.test(password);
      const hasNumber = /[0-9]/.test(password);
      const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

      return {
        isValid: password.length >= minLength && hasUpperCase && hasLowerCase && hasNumber,
        minLength: password.length >= minLength,
        hasUpperCase,
        hasLowerCase,
        hasNumber,
        hasSpecialChar,
      };
    };

    it('devrait valider un mot de passe fort', () => {
      const password = 'Password123!';
      const result = validatePassword(password);
      
      expect(result.isValid).toBe(true);
      expect(result.minLength).toBe(true);
      expect(result.hasUpperCase).toBe(true);
      expect(result.hasLowerCase).toBe(true);
      expect(result.hasNumber).toBe(true);
      expect(result.hasSpecialChar).toBe(true);
    });

    it('devrait rejeter un mot de passe trop court', () => {
      const password = 'Pass1!';
      const result = validatePassword(password);
      
      expect(result.isValid).toBe(false);
      expect(result.minLength).toBe(false);
    });

    it('devrait rejeter un mot de passe sans majuscule', () => {
      const password = 'password123!';
      const result = validatePassword(password);
      
      expect(result.isValid).toBe(false);
      expect(result.hasUpperCase).toBe(false);
    });

    it('devrait rejeter un mot de passe sans minuscule', () => {
      const password = 'PASSWORD123!';
      const result = validatePassword(password);
      
      expect(result.isValid).toBe(false);
      expect(result.hasLowerCase).toBe(false);
    });

    it('devrait rejeter un mot de passe sans chiffre', () => {
      const password = 'Password!';
      const result = validatePassword(password);
      
      expect(result.isValid).toBe(false);
      expect(result.hasNumber).toBe(false);
    });
  });

  describe('Validation de Montant', () => {
    const validateAmount = (amount: number, min: number = 0, max: number = Infinity) => {
      return {
        isValid: amount >= min && amount <= max && Number.isFinite(amount),
        isPositive: amount > 0,
        isInRange: amount >= min && amount <= max,
        isFinite: Number.isFinite(amount),
      };
    };

    it('devrait valider un montant positif', () => {
      const amount = 1000;
      const result = validateAmount(amount);
      
      expect(result.isValid).toBe(true);
      expect(result.isPositive).toBe(true);
    });

    it('devrait rejeter un montant négatif', () => {
      const amount = -100;
      const result = validateAmount(amount);
      
      expect(result.isValid).toBe(false);
      expect(result.isPositive).toBe(false);
    });

    it('devrait valider un montant dans une plage', () => {
      const amount = 5000;
      const result = validateAmount(amount, 1000, 10000);
      
      expect(result.isValid).toBe(true);
      expect(result.isInRange).toBe(true);
    });

    it('devrait rejeter un montant hors plage', () => {
      const amount = 15000;
      const result = validateAmount(amount, 1000, 10000);
      
      expect(result.isValid).toBe(false);
      expect(result.isInRange).toBe(false);
    });

    it('devrait rejeter Infinity', () => {
      const amount = Infinity;
      const result = validateAmount(amount);
      
      expect(result.isValid).toBe(false);
      expect(result.isFinite).toBe(false);
    });
  });

  describe('Validation de Date', () => {
    const validateDate = (dateString: string) => {
      const date = new Date(dateString);
      const isValidDate = !isNaN(date.getTime());
      const isFutureDate = date > new Date();
      const isPastDate = date < new Date();

      return {
        isValid: isValidDate,
        isFuture: isFutureDate,
        isPast: isPastDate,
        date: isValidDate ? date : null,
      };
    };

    it('devrait valider une date au format ISO', () => {
      const dateString = '2025-10-19';
      const result = validateDate(dateString);
      
      expect(result.isValid).toBe(true);
      expect(result.date).toBeInstanceOf(Date);
    });

    it('devrait détecter une date future', () => {
      const dateString = '2026-01-01';
      const result = validateDate(dateString);
      
      expect(result.isValid).toBe(true);
      expect(result.isFuture).toBe(true);
    });

    it('devrait détecter une date passée', () => {
      const dateString = '2024-01-01';
      const result = validateDate(dateString);
      
      expect(result.isValid).toBe(true);
      expect(result.isPast).toBe(true);
    });

    it('devrait rejeter une date invalide', () => {
      const dateString = 'invalid-date';
      const result = validateDate(dateString);
      
      expect(result.isValid).toBe(false);
      expect(result.date).toBeNull();
    });
  });

  describe('Validation de Code Postal Ivoirien', () => {
    // Format: 2 lettres + 3-4 chiffres (ex: AB 123 ou AB 1234)
    const postalCodeRegex = /^[A-Z]{2}\s?\d{3,4}$/;

    it('devrait valider un code postal avec espace', () => {
      const code = 'AB 123';
      expect(postalCodeRegex.test(code)).toBe(true);
    });

    it('devrait valider un code postal sans espace', () => {
      const code = 'AB123';
      expect(postalCodeRegex.test(code)).toBe(true);
    });

    it('devrait valider un code postal à 4 chiffres', () => {
      const code = 'AB1234';
      expect(postalCodeRegex.test(code)).toBe(true);
    });

    it('devrait rejeter un code avec minuscules', () => {
      const code = 'ab123';
      expect(postalCodeRegex.test(code)).toBe(false);
    });

    it('devrait rejeter un code trop court', () => {
      const code = 'AB12';
      expect(postalCodeRegex.test(code)).toBe(false);
    });
  });

  describe('Validation de Quantité', () => {
    const validateQuantity = (quantity: number, allowDecimal: boolean = false) => {
      const isPositive = quantity > 0;
      const isInteger = Number.isInteger(quantity);
      const isValid = isPositive && (allowDecimal || isInteger);

      return {
        isValid,
        isPositive,
        isInteger,
      };
    };

    it('devrait valider une quantité entière positive', () => {
      const quantity = 10;
      const result = validateQuantity(quantity);
      
      expect(result.isValid).toBe(true);
      expect(result.isInteger).toBe(true);
    });

    it('devrait rejeter une quantité décimale si non autorisée', () => {
      const quantity = 10.5;
      const result = validateQuantity(quantity, false);
      
      expect(result.isValid).toBe(false);
      expect(result.isInteger).toBe(false);
    });

    it('devrait valider une quantité décimale si autorisée', () => {
      const quantity = 10.5;
      const result = validateQuantity(quantity, true);
      
      expect(result.isValid).toBe(true);
      expect(result.isPositive).toBe(true);
    });

    it('devrait rejeter une quantité négative', () => {
      const quantity = -5;
      const result = validateQuantity(quantity);
      
      expect(result.isValid).toBe(false);
      expect(result.isPositive).toBe(false);
    });
  });
});

