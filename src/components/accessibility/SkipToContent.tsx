import React from 'react';

/**
 * Composant "Passer au contenu principal"
 * 
 * Permet aux utilisateurs de lecteurs d'écran et de navigation au clavier
 * de sauter directement au contenu principal en évitant la navigation.
 * 
 * Conforme aux directives WCAG 2.1 niveau AA
 */
export const SkipToContent: React.FC = () => {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      tabIndex={0}
    >
      Passer au contenu principal
    </a>
  );
};

/**
 * Hook pour annoncer les changements de page aux lecteurs d'écran
 */
export const usePageAnnouncement = (pageTitle: string) => {
  React.useEffect(() => {
    // Créer ou mettre à jour la région ARIA live pour les annonces
    let announcer = document.getElementById('page-announcer');
    
    if (!announcer) {
      announcer = document.createElement('div');
      announcer.id = 'page-announcer';
      announcer.setAttribute('role', 'status');
      announcer.setAttribute('aria-live', 'polite');
      announcer.setAttribute('aria-atomic', 'true');
      announcer.className = 'sr-only';
      document.body.appendChild(announcer);
    }

    // Annoncer le changement de page
    announcer.textContent = `Page chargée : ${pageTitle}`;

    // Nettoyer après un court délai
    const timeout = setTimeout(() => {
      if (announcer) {
        announcer.textContent = '';
      }
    }, 1000);

    return () => clearTimeout(timeout);
  }, [pageTitle]);
};

/**
 * Composant pour les régions ARIA principales
 */
interface MainContentProps {
  children: React.ReactNode;
  className?: string;
}

export const MainContent: React.FC<MainContentProps> = ({ children, className = '' }) => {
  return (
    <main
      id="main-content"
      role="main"
      tabIndex={-1}
      className={className}
    >
      {children}
    </main>
  );
};

/**
 * Composant pour les messages d'erreur accessibles
 */
interface AccessibleErrorProps {
  error: string;
  id?: string;
}

export const AccessibleError: React.FC<AccessibleErrorProps> = ({ error, id }) => {
  return (
    <div
      id={id}
      role="alert"
      aria-live="assertive"
      className="text-destructive text-sm mt-1"
    >
      {error}
    </div>
  );
};

/**
 * Composant pour les messages de succès accessibles
 */
interface AccessibleSuccessProps {
  message: string;
  id?: string;
}

export const AccessibleSuccess: React.FC<AccessibleSuccessProps> = ({ message, id }) => {
  return (
    <div
      id={id}
      role="status"
      aria-live="polite"
      className="text-green-600 text-sm mt-1"
    >
      {message}
    </div>
  );
};

/**
 * Hook pour gérer le focus après une action
 */
export const useFocusManagement = () => {
  const focusElement = React.useCallback((selector: string) => {
    const element = document.querySelector(selector) as HTMLElement;
    if (element) {
      element.focus();
    }
  }, []);

  const focusById = React.useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.focus();
    }
  }, []);

  return { focusElement, focusById };
};

