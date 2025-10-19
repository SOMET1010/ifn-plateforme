/**
 * Service de sécurité pour la validation et la sanitization des données
 * 
 * Protège contre les attaques XSS, injection SQL, et autres vulnérabilités
 */

/**
 * Échapper les caractères HTML pour prévenir les attaques XSS
 */
export const escapeHtml = (text: string): string => {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  
  return text.replace(/[&<>"']/g, (char) => map[char]);
};

/**
 * Nettoyer une chaîne de caractères des balises HTML
 */
export const stripHtml = (html: string): string => {
  const tmp = document.createElement('DIV');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
};

/**
 * Valider et nettoyer une URL
 */
export const sanitizeUrl = (url: string): string | null => {
  try {
    const parsed = new URL(url);
    
    // Autoriser uniquement les protocoles sûrs
    const allowedProtocols = ['http:', 'https:', 'mailto:', 'tel:'];
    if (!allowedProtocols.includes(parsed.protocol)) {
      return null;
    }
    
    return parsed.toString();
  } catch (e) {
    return null;
  }
};

/**
 * Valider un email
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 254;
};

/**
 * Valider un numéro de téléphone ivoirien
 */
export const isValidIvoirianPhone = (phone: string): boolean => {
  // Format: +225 XX XX XX XX XX ou 00225 XX XX XX XX XX ou 0X XX XX XX XX
  const phoneRegex = /^(\+225|00225|0)?[0-9]{10}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

/**
 * Nettoyer un numéro de téléphone
 */
export const sanitizePhone = (phone: string): string => {
  return phone.replace(/[^0-9+]/g, '');
};

/**
 * Valider et nettoyer un montant
 */
export const sanitizeAmount = (amount: string | number): number | null => {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  
  if (isNaN(num) || !isFinite(num) || num < 0) {
    return null;
  }
  
  // Arrondir à 2 décimales
  return Math.round(num * 100) / 100;
};

/**
 * Valider une date
 */
export const isValidDate = (dateString: string): boolean => {
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date.getTime());
};

/**
 * Nettoyer une chaîne de caractères
 */
export const sanitizeString = (str: string, maxLength: number = 1000): string => {
  // Supprimer les caractères de contrôle
  let cleaned = str.replace(/[\x00-\x1F\x7F]/g, '');
  
  // Limiter la longueur
  if (cleaned.length > maxLength) {
    cleaned = cleaned.substring(0, maxLength);
  }
  
  // Trim
  cleaned = cleaned.trim();
  
  return cleaned;
};

/**
 * Valider un mot de passe selon les critères de sécurité
 */
export const validatePassword = (password: string): {
  isValid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('Le mot de passe doit contenir au moins 8 caractères');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Le mot de passe doit contenir au moins une majuscule');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Le mot de passe doit contenir au moins une minuscule');
  }
  
  if (!/[0-9]/.test(password)) {
    errors.push('Le mot de passe doit contenir au moins un chiffre');
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Le mot de passe doit contenir au moins un caractère spécial');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

/**
 * Générer un token CSRF
 */
export const generateCsrfToken = (): string => {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};

/**
 * Valider un token CSRF
 */
export const validateCsrfToken = (token: string, storedToken: string): boolean => {
  return token === storedToken && token.length === 64;
};

/**
 * Encoder en Base64 de manière sécurisée
 */
export const safeBase64Encode = (str: string): string => {
  try {
    return btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (_, p1) => {
      return String.fromCharCode(parseInt(p1, 16));
    }));
  } catch (e) {
    console.error('Base64 encoding error:', e);
    return '';
  }
};

/**
 * Décoder depuis Base64 de manière sécurisée
 */
export const safeBase64Decode = (str: string): string => {
  try {
    return decodeURIComponent(Array.prototype.map.call(atob(str), (c) => {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
  } catch (e) {
    console.error('Base64 decoding error:', e);
    return '';
  }
};

/**
 * Vérifier si une chaîne contient des caractères dangereux
 */
export const containsDangerousChars = (str: string): boolean => {
  // Détecter les tentatives d'injection SQL
  const sqlInjectionPattern = /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|EXECUTE)\b)|(-{2})|(\bOR\b.*=.*)|(\bAND\b.*=.*)/i;
  
  // Détecter les tentatives de XSS
  const xssPattern = /<script|javascript:|onerror=|onload=/i;
  
  return sqlInjectionPattern.test(str) || xssPattern.test(str);
};

/**
 * Nettoyer les données d'un formulaire
 */
export const sanitizeFormData = <T extends Record<string, any>>(data: T): T => {
  const sanitized = {} as T;
  
  for (const [key, value] of Object.entries(data)) {
    if (typeof value === 'string') {
      sanitized[key as keyof T] = sanitizeString(value) as any;
    } else if (typeof value === 'number') {
      sanitized[key as keyof T] = value;
    } else if (Array.isArray(value)) {
      sanitized[key as keyof T] = value.map(item => 
        typeof item === 'string' ? sanitizeString(item) : item
      ) as any;
    } else {
      sanitized[key as keyof T] = value;
    }
  }
  
  return sanitized;
};

/**
 * Vérifier la force d'un mot de passe
 */
export const checkPasswordStrength = (password: string): {
  score: number; // 0-4
  feedback: string;
} => {
  let score = 0;
  
  // Longueur
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  
  // Complexité
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;
  
  // Limiter le score à 4
  score = Math.min(score, 4);
  
  const feedback = [
    'Très faible',
    'Faible',
    'Moyen',
    'Fort',
    'Très fort',
  ][score];
  
  return { score, feedback };
};

/**
 * Limiter le taux de requêtes (rate limiting côté client)
 */
export class RateLimiter {
  private requests: Map<string, number[]> = new Map();
  private maxRequests: number;
  private windowMs: number;

  constructor(maxRequests: number = 10, windowMs: number = 60000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  public canMakeRequest(key: string): boolean {
    const now = Date.now();
    const requests = this.requests.get(key) || [];
    
    // Filtrer les requêtes dans la fenêtre de temps
    const recentRequests = requests.filter(time => now - time < this.windowMs);
    
    if (recentRequests.length >= this.maxRequests) {
      return false;
    }
    
    recentRequests.push(now);
    this.requests.set(key, recentRequests);
    
    return true;
  }

  public getRemainingRequests(key: string): number {
    const now = Date.now();
    const requests = this.requests.get(key) || [];
    const recentRequests = requests.filter(time => now - time < this.windowMs);
    
    return Math.max(0, this.maxRequests - recentRequests.length);
  }
}

