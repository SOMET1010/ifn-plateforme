import React from 'react';
import { Helmet } from 'react-helmet-async';

export interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  locale?: string;
  siteName?: string;
}

/**
 * Composant SEO pour gérer les métadonnées de la page
 * 
 * Optimisé pour:
 * - Google Search
 * - Facebook Open Graph
 * - Twitter Cards
 * - WhatsApp
 */
export const SEOHead: React.FC<SEOProps> = ({
  title,
  description,
  keywords = [],
  image = '/og-image.png',
  url,
  type = 'website',
  author,
  publishedTime,
  modifiedTime,
  locale = 'fr_CI',
  siteName = 'Plateforme IFN - Inclusion Financière Numérique',
}) => {
  const fullTitle = `${title} | ${siteName}`;
  const fullUrl = url || (typeof window !== 'undefined' ? window.location.href : '');
  const fullImage = image.startsWith('http') ? image : `${fullUrl}${image}`;

  return (
    <Helmet>
      {/* Métadonnées de base */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords.length > 0 && <meta name="keywords" content={keywords.join(', ')} />}
      {author && <meta name="author" content={author} />}

      {/* Open Graph (Facebook, WhatsApp, LinkedIn) */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content={locale} />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImage} />

      {/* Métadonnées supplémentaires pour le SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      <link rel="canonical" href={fullUrl} />

      {/* Métadonnées pour les applications mobiles */}
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="apple-mobile-web-app-title" content={siteName} />

      {/* Métadonnées pour WhatsApp */}
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
    </Helmet>
  );
};

/**
 * Hook pour générer les métadonnées SEO
 */
export const useSEO = (props: SEOProps) => {
  return <SEOHead {...props} />;
};

/**
 * Métadonnées par défaut pour différentes pages
 */
export const defaultSEO = {
  home: {
    title: 'Accueil',
    description: 'Plateforme d\'inclusion financière numérique pour les producteurs, marchands et coopératives en Côte d\'Ivoire',
    keywords: ['inclusion financière', 'agriculture', 'Côte d\'Ivoire', 'coopérative', 'producteur', 'marchand'],
  },
  marketplace: {
    title: 'Marketplace',
    description: 'Achetez et vendez des produits agricoles directement auprès des producteurs et coopératives',
    keywords: ['marketplace', 'produits agricoles', 'achat', 'vente', 'Côte d\'Ivoire'],
  },
  producer: {
    title: 'Espace Producteur',
    description: 'Gérez vos récoltes, vos offres et vos ventes en toute simplicité',
    keywords: ['producteur', 'agriculture', 'récolte', 'vente', 'gestion'],
  },
  merchant: {
    title: 'Espace Marchand',
    description: 'Gérez votre commerce, vos stocks et vos transactions efficacement',
    keywords: ['marchand', 'commerce', 'stock', 'vente', 'gestion'],
  },
  cooperative: {
    title: 'Espace Coopérative',
    description: 'Coordonnez vos membres, gérez les commandes groupées et optimisez la logistique',
    keywords: ['coopérative', 'agriculture', 'commande groupée', 'logistique', 'gestion'],
  },
};

