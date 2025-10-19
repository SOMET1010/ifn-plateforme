/**
 * Service de monitoring des performances de l'application
 * 
 * Surveille et enregistre les métriques de performance clés
 * (Core Web Vitals, temps de chargement, interactions utilisateur)
 */

import { logger } from './logger';

export interface PerformanceMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  timestamp: number;
}

export interface PageLoadMetrics {
  dns: number;
  tcp: number;
  ttfb: number; // Time to First Byte
  download: number;
  domInteractive: number;
  domComplete: number;
  loadComplete: number;
}

class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private metrics: PerformanceMetric[] = [];

  private constructor() {
    this.initializeObservers();
  }

  public static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  /**
   * Initialiser les observateurs de performance
   */
  private initializeObservers(): void {
    // Observer les Core Web Vitals
    this.observeLCP(); // Largest Contentful Paint
    this.observeFID(); // First Input Delay
    this.observeCLS(); // Cumulative Layout Shift

    // Observer les métriques de navigation
    this.observeNavigationTiming();
  }

  /**
   * Observer le Largest Contentful Paint (LCP)
   * Cible: < 2.5s (good), < 4s (needs improvement), >= 4s (poor)
   */
  private observeLCP(): void {
    if ('PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1] as any;
          
          if (lastEntry) {
            const lcp = lastEntry.renderTime || lastEntry.loadTime;
            this.recordMetric('LCP', lcp, this.rateLCP(lcp));
          }
        });

        observer.observe({ entryTypes: ['largest-contentful-paint'] });
      } catch (e) {
        logger.warn('LCP observer not supported', { error: e });
      }
    }
  }

  /**
   * Observer le First Input Delay (FID)
   * Cible: < 100ms (good), < 300ms (needs improvement), >= 300ms (poor)
   */
  private observeFID(): void {
    if ('PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          
          entries.forEach((entry: any) => {
            const fid = entry.processingStart - entry.startTime;
            this.recordMetric('FID', fid, this.rateFID(fid));
          });
        });

        observer.observe({ entryTypes: ['first-input'] });
      } catch (e) {
        logger.warn('FID observer not supported', { error: e });
      }
    }
  }

  /**
   * Observer le Cumulative Layout Shift (CLS)
   * Cible: < 0.1 (good), < 0.25 (needs improvement), >= 0.25 (poor)
   */
  private observeCLS(): void {
    if ('PerformanceObserver' in window) {
      try {
        let clsValue = 0;
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          
          entries.forEach((entry: any) => {
            if (!entry.hadRecentInput) {
              clsValue += entry.value;
              this.recordMetric('CLS', clsValue, this.rateCLS(clsValue));
            }
          });
        });

        observer.observe({ entryTypes: ['layout-shift'] });
      } catch (e) {
        logger.warn('CLS observer not supported', { error: e });
      }
    }
  }

  /**
   * Observer les métriques de navigation
   */
  private observeNavigationTiming(): void {
    if ('performance' in window && 'timing' in window.performance) {
      window.addEventListener('load', () => {
        setTimeout(() => {
          const timing = window.performance.timing;
          const metrics = this.calculatePageLoadMetrics(timing);
          
          logger.info('Page Load Metrics', metrics);
          
          // Enregistrer les métriques importantes
          this.recordMetric('TTFB', metrics.ttfb, this.rateTTFB(metrics.ttfb));
          this.recordMetric('DOMInteractive', metrics.domInteractive, 'good');
          this.recordMetric('LoadComplete', metrics.loadComplete, 'good');
        }, 0);
      });
    }
  }

  /**
   * Calculer les métriques de chargement de page
   */
  private calculatePageLoadMetrics(timing: PerformanceTiming): PageLoadMetrics {
    return {
      dns: timing.domainLookupEnd - timing.domainLookupStart,
      tcp: timing.connectEnd - timing.connectStart,
      ttfb: timing.responseStart - timing.requestStart,
      download: timing.responseEnd - timing.responseStart,
      domInteractive: timing.domInteractive - timing.navigationStart,
      domComplete: timing.domComplete - timing.navigationStart,
      loadComplete: timing.loadEventEnd - timing.navigationStart,
    };
  }

  /**
   * Évaluer le LCP
   */
  private rateLCP(value: number): 'good' | 'needs-improvement' | 'poor' {
    if (value <= 2500) return 'good';
    if (value <= 4000) return 'needs-improvement';
    return 'poor';
  }

  /**
   * Évaluer le FID
   */
  private rateFID(value: number): 'good' | 'needs-improvement' | 'poor' {
    if (value <= 100) return 'good';
    if (value <= 300) return 'needs-improvement';
    return 'poor';
  }

  /**
   * Évaluer le CLS
   */
  private rateCLS(value: number): 'good' | 'needs-improvement' | 'poor' {
    if (value <= 0.1) return 'good';
    if (value <= 0.25) return 'needs-improvement';
    return 'poor';
  }

  /**
   * Évaluer le TTFB
   */
  private rateTTFB(value: number): 'good' | 'needs-improvement' | 'poor' {
    if (value <= 800) return 'good';
    if (value <= 1800) return 'needs-improvement';
    return 'poor';
  }

  /**
   * Enregistrer une métrique
   */
  private recordMetric(
    name: string,
    value: number,
    rating: 'good' | 'needs-improvement' | 'poor'
  ): void {
    const metric: PerformanceMetric = {
      name,
      value,
      rating,
      timestamp: Date.now(),
    };

    this.metrics.push(metric);

    // Logger si la performance est mauvaise
    if (rating === 'poor') {
      logger.warn(`Performance metric ${name} is poor`, {
        metric: name,
        value,
        rating,
      });
    }

    // Envoyer à un service d'analytics (Google Analytics, etc.)
    this.sendToAnalytics(metric);
  }

  /**
   * Envoyer les métriques à un service d'analytics
   */
  private sendToAnalytics(metric: PerformanceMetric): void {
    // Intégration Google Analytics 4
    if (window.gtag) {
      window.gtag('event', 'web_vitals', {
        event_category: 'Web Vitals',
        event_label: metric.name,
        value: Math.round(metric.value),
        metric_rating: metric.rating,
      });
    }

    // Vous pouvez ajouter d'autres intégrations ici
  }

  /**
   * Mesurer la durée d'une action
   */
  public measureAction(actionName: string, action: () => void | Promise<void>): void {
    const startTime = performance.now();

    const finish = () => {
      const duration = performance.now() - startTime;
      logger.info(`Action completed: ${actionName}`, {
        action: actionName,
        duration: Math.round(duration),
      });
    };

    const result = action();

    if (result instanceof Promise) {
      result.then(finish).catch((error) => {
        finish();
        logger.error(`Action failed: ${actionName}`, error);
      });
    } else {
      finish();
    }
  }

  /**
   * Obtenir toutes les métriques
   */
  public getMetrics(): PerformanceMetric[] {
    return [...this.metrics];
  }

  /**
   * Obtenir les métriques par nom
   */
  public getMetricsByName(name: string): PerformanceMetric[] {
    return this.metrics.filter(m => m.name === name);
  }

  /**
   * Obtenir un résumé des performances
   */
  public getPerformanceSummary(): {
    good: number;
    needsImprovement: number;
    poor: number;
  } {
    const summary = {
      good: 0,
      needsImprovement: 0,
      poor: 0,
    };

    this.metrics.forEach(metric => {
      if (metric.rating === 'good') summary.good++;
      else if (metric.rating === 'needs-improvement') summary.needsImprovement++;
      else summary.poor++;
    });

    return summary;
  }
}

// Export de l'instance singleton
export const performanceMonitor = PerformanceMonitor.getInstance();

// Types pour Google Analytics
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

/**
 * Hook React pour mesurer les performances des composants
 */
export const usePerformanceMonitoring = (componentName: string) => {
  const measureRender = () => {
    const startTime = performance.now();

    return () => {
      const duration = performance.now() - startTime;
      logger.debug(`Component render: ${componentName}`, {
        component: componentName,
        renderTime: Math.round(duration),
      });
    };
  };

  return { measureRender };
};

