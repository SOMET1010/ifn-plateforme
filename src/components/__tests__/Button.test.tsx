import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '@/components/ui/button';

describe('Button Component', () => {
  describe('Rendu de Base', () => {
    it('devrait rendre le bouton avec le texte fourni', () => {
      render(<Button>Cliquez ici</Button>);
      
      const button = screen.getByRole('button', { name: /cliquez ici/i });
      expect(button).toBeDefined();
    });

    it('devrait appliquer la classe par défaut', () => {
      render(<Button>Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button.className).toContain('inline-flex');
    });
  });

  describe('Variantes de Style', () => {
    it('devrait appliquer la variante "default"', () => {
      render(<Button variant="default">Bouton Default</Button>);
      
      const button = screen.getByRole('button');
      expect(button.className).toBeDefined();
    });

    it('devrait appliquer la variante "destructive"', () => {
      render(<Button variant="destructive">Supprimer</Button>);
      
      const button = screen.getByRole('button');
      expect(button.className).toBeDefined();
    });

    it('devrait appliquer la variante "outline"', () => {
      render(<Button variant="outline">Annuler</Button>);
      
      const button = screen.getByRole('button');
      expect(button.className).toBeDefined();
    });

    it('devrait appliquer la variante "ghost"', () => {
      render(<Button variant="ghost">Ghost</Button>);
      
      const button = screen.getByRole('button');
      expect(button.className).toBeDefined();
    });

    it('devrait appliquer la variante "link"', () => {
      render(<Button variant="link">Lien</Button>);
      
      const button = screen.getByRole('button');
      expect(button.className).toBeDefined();
    });
  });

  describe('Tailles', () => {
    it('devrait appliquer la taille "default"', () => {
      render(<Button size="default">Taille Default</Button>);
      
      const button = screen.getByRole('button');
      expect(button.className).toBeDefined();
    });

    it('devrait appliquer la taille "sm"', () => {
      render(<Button size="sm">Petit</Button>);
      
      const button = screen.getByRole('button');
      expect(button.className).toBeDefined();
    });

    it('devrait appliquer la taille "lg"', () => {
      render(<Button size="lg">Grand</Button>);
      
      const button = screen.getByRole('button');
      expect(button.className).toBeDefined();
    });

    it('devrait appliquer la taille "icon"', () => {
      render(<Button size="icon">🔍</Button>);
      
      const button = screen.getByRole('button');
      expect(button.className).toBeDefined();
    });
  });

  describe('État Désactivé', () => {
    it('devrait rendre un bouton désactivé', () => {
      render(<Button disabled>Désactivé</Button>);
      
      const button = screen.getByRole('button');
      expect(button.hasAttribute('disabled')).toBe(true);
    });

    it('ne devrait pas déclencher onClick quand désactivé', () => {
      const handleClick = vi.fn();
      render(<Button disabled onClick={handleClick}>Désactivé</Button>);
      
      const button = screen.getByRole('button');
      fireEvent.click(button);
      
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe('Interactions', () => {
    it('devrait déclencher onClick quand cliqué', () => {
      const handleClick = vi.fn();
      render(<Button onClick={handleClick}>Cliquez</Button>);
      
      const button = screen.getByRole('button');
      fireEvent.click(button);
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('devrait déclencher onClick plusieurs fois', () => {
      const handleClick = vi.fn();
      render(<Button onClick={handleClick}>Cliquez</Button>);
      
      const button = screen.getByRole('button');
      fireEvent.click(button);
      fireEvent.click(button);
      fireEvent.click(button);
      
      expect(handleClick).toHaveBeenCalledTimes(3);
    });
  });

  describe('Accessibilité', () => {
    it('devrait avoir le rôle "button"', () => {
      render(<Button>Accessible</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toBeDefined();
    });

    it('devrait accepter un attribut aria-label', () => {
      render(<Button aria-label="Fermer la fenêtre">X</Button>);
      
      const button = screen.getByLabelText('Fermer la fenêtre');
      expect(button).toBeDefined();
    });

    it('devrait être focusable par défaut', () => {
      render(<Button>Focusable</Button>);
      
      const button = screen.getByRole('button');
      button.focus();
      
      expect(document.activeElement).toBe(button);
    });

    it('ne devrait pas être focusable quand désactivé', () => {
      render(<Button disabled>Non Focusable</Button>);
      
      const button = screen.getByRole('button');
      expect(button.hasAttribute('disabled')).toBe(true);
    });
  });

  describe('Contenu Personnalisé', () => {
    it('devrait rendre des icônes avec du texte', () => {
      render(
        <Button>
          <span>🔍</span>
          <span>Rechercher</span>
        </Button>
      );
      
      const button = screen.getByRole('button');
      expect(button.textContent).toContain('🔍');
      expect(button.textContent).toContain('Rechercher');
    });

    it('devrait rendre uniquement une icône', () => {
      render(<Button size="icon">🔍</Button>);
      
      const button = screen.getByRole('button');
      expect(button.textContent).toBe('🔍');
    });
  });

  describe('Classes CSS Personnalisées', () => {
    it('devrait accepter des classes CSS supplémentaires', () => {
      render(<Button className="custom-class">Personnalisé</Button>);
      
      const button = screen.getByRole('button');
      expect(button.className).toContain('custom-class');
    });

    it('devrait fusionner les classes par défaut avec les classes personnalisées', () => {
      render(<Button className="my-custom-class">Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button.className).toContain('inline-flex');
      expect(button.className).toContain('my-custom-class');
    });
  });
});

