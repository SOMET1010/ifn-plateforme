/**
 * Service de logging centralisé pour l'application IFN
 * 
 * Fournit des fonctions de logging avec différents niveaux de sévérité
 * et intégration avec des services externes (Sentry, LogRocket, etc.)
 */

export enum LogLevel {
  DEBUG = 'debug',
  INFO = 'info',
  WARN = 'warn',
  ERROR = 'error',
  FATAL = 'fatal',
}

export interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: Record<string, any>;
  error?: Error;
  userId?: string;
  sessionId?: string;
  url?: string;
}

class Logger {
  private static instance: Logger;
  private logs: LogEntry[] = [];
  private maxLogs: number = 1000;
  private isProduction: boolean;

  private constructor() {
    this.isProduction = import.meta.env.PROD;
  }

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  /**
   * Créer une entrée de log
   */
  private createLogEntry(
    level: LogLevel,
    message: string,
    context?: Record<string, any>,
    error?: Error
  ): LogEntry {
    return {
      level,
      message,
      timestamp: new Date().toISOString(),
      context,
      error,
      userId: this.getCurrentUserId(),
      sessionId: this.getSessionId(),
      url: window.location.href,
    };
  }

  /**
   * Obtenir l'ID utilisateur actuel
   */
  private getCurrentUserId(): string | undefined {
    // À implémenter selon votre système d'authentification
    return localStorage.getItem('userId') || undefined;
  }

  /**
   * Obtenir l'ID de session
   */
  private getSessionId(): string | undefined {
    let sessionId = sessionStorage.getItem('sessionId');
    if (!sessionId) {
      sessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem('sessionId', sessionId);
    }
    return sessionId;
  }

  /**
   * Stocker le log
   */
  private storeLog(entry: LogEntry): void {
    this.logs.push(entry);
    
    // Limiter le nombre de logs en mémoire
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }

    // Stocker dans localStorage pour persistance
    try {
      const recentLogs = this.logs.slice(-100); // Garder les 100 derniers
      localStorage.setItem('app_logs', JSON.stringify(recentLogs));
    } catch (e) {
      console.warn('Impossible de stocker les logs dans localStorage', e);
    }
  }

  /**
   * Envoyer le log à la console
   */
  private logToConsole(entry: LogEntry): void {
    const { level, message, context, error } = entry;
    const prefix = `[${entry.timestamp}] [${level.toUpperCase()}]`;

    switch (level) {
      case LogLevel.DEBUG:
        if (!this.isProduction) {
          console.debug(prefix, message, context, error);
        }
        break;
      case LogLevel.INFO:
        console.info(prefix, message, context);
        break;
      case LogLevel.WARN:
        console.warn(prefix, message, context);
        break;
      case LogLevel.ERROR:
      case LogLevel.FATAL:
        console.error(prefix, message, context, error);
        break;
    }
  }

  /**
   * Envoyer le log à un service externe (Sentry, LogRocket, etc.)
   */
  private async sendToExternalService(entry: LogEntry): Promise<void> {
    // Ne pas envoyer les logs DEBUG en production
    if (this.isProduction && entry.level === LogLevel.DEBUG) {
      return;
    }

    // Intégration Sentry (à configurer)
    if (window.Sentry && (entry.level === LogLevel.ERROR || entry.level === LogLevel.FATAL)) {
      window.Sentry.captureException(entry.error || new Error(entry.message), {
        level: entry.level === LogLevel.FATAL ? 'fatal' : 'error',
        contexts: {
          custom: entry.context,
        },
        user: entry.userId ? { id: entry.userId } : undefined,
      });
    }

    // Vous pouvez ajouter d'autres intégrations ici
    // (LogRocket, DataDog, CloudWatch, etc.)
  }

  /**
   * Méthode principale de logging
   */
  private log(
    level: LogLevel,
    message: string,
    context?: Record<string, any>,
    error?: Error
  ): void {
    const entry = this.createLogEntry(level, message, context, error);
    
    this.storeLog(entry);
    this.logToConsole(entry);
    
    // Envoyer de manière asynchrone pour ne pas bloquer
    this.sendToExternalService(entry).catch(console.error);
  }

  /**
   * Log de niveau DEBUG
   */
  public debug(message: string, context?: Record<string, any>): void {
    this.log(LogLevel.DEBUG, message, context);
  }

  /**
   * Log de niveau INFO
   */
  public info(message: string, context?: Record<string, any>): void {
    this.log(LogLevel.INFO, message, context);
  }

  /**
   * Log de niveau WARN
   */
  public warn(message: string, context?: Record<string, any>): void {
    this.log(LogLevel.WARN, message, context);
  }

  /**
   * Log de niveau ERROR
   */
  public error(message: string, error?: Error, context?: Record<string, any>): void {
    this.log(LogLevel.ERROR, message, context, error);
  }

  /**
   * Log de niveau FATAL
   */
  public fatal(message: string, error?: Error, context?: Record<string, any>): void {
    this.log(LogLevel.FATAL, message, context, error);
  }

  /**
   * Obtenir tous les logs
   */
  public getLogs(): LogEntry[] {
    return [...this.logs];
  }

  /**
   * Obtenir les logs par niveau
   */
  public getLogsByLevel(level: LogLevel): LogEntry[] {
    return this.logs.filter(log => log.level === level);
  }

  /**
   * Effacer tous les logs
   */
  public clearLogs(): void {
    this.logs = [];
    localStorage.removeItem('app_logs');
  }

  /**
   * Exporter les logs au format JSON
   */
  public exportLogs(): string {
    return JSON.stringify(this.logs, null, 2);
  }

  /**
   * Télécharger les logs
   */
  public downloadLogs(): void {
    const dataStr = this.exportLogs();
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ifn-logs-${new Date().toISOString()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }
}

// Export de l'instance singleton
export const logger = Logger.getInstance();

// Types pour Sentry (si utilisé)
declare global {
  interface Window {
    Sentry?: {
      captureException: (error: Error, options?: any) => void;
      captureMessage: (message: string, level?: string) => void;
    };
  }
}

/**
 * Hook React pour utiliser le logger
 */
export const useLogger = () => {
  return {
    debug: logger.debug.bind(logger),
    info: logger.info.bind(logger),
    warn: logger.warn.bind(logger),
    error: logger.error.bind(logger),
    fatal: logger.fatal.bind(logger),
  };
};

/**
 * Fonction utilitaire pour logger les erreurs API
 */
export const logApiError = (
  endpoint: string,
  method: string,
  error: Error,
  statusCode?: number
): void => {
  logger.error(`Erreur API: ${method} ${endpoint}`, error, {
    endpoint,
    method,
    statusCode,
  });
};

/**
 * Fonction utilitaire pour logger les performances
 */
export const logPerformance = (
  action: string,
  duration: number,
  metadata?: Record<string, any>
): void => {
  logger.info(`Performance: ${action}`, {
    action,
    duration,
    ...metadata,
  });
};

