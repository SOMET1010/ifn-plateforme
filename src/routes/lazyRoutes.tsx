import { lazy, Suspense } from 'react';
import { Loader2 } from 'lucide-react';

/**
 * Composant de chargement affiché pendant le lazy loading
 */
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="text-center">
      <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
      <p className="text-muted-foreground">Chargement...</p>
    </div>
  </div>
);

/**
 * HOC pour wrapper les composants lazy avec Suspense
 */
export const withSuspense = (Component: React.LazyExoticComponent<any>) => {
  return (props: any) => (
    <Suspense fallback={<LoadingFallback />}>
      <Component {...props} />
    </Suspense>
  );
};

// Pages publiques (chargement immédiat)
export { Login } from '../pages/Login';
export { default as Welcome } from '../pages/Welcome';
export { default as LandingPage } from '../pages/LandingPage';

// Pages d'authentification (lazy)
export const SignupRole = withSuspense(lazy(() => import('../pages/auth/SignupRole')));
export const SignupDetails = withSuspense(lazy(() => import('../pages/auth/SignupDetails')));
export const SignupVerify = withSuspense(lazy(() => import('../pages/auth/SignupVerify')));
export const SignupSuccess = withSuspense(lazy(() => import('../pages/auth/SignupSuccess')));
export const ForgotPassword = withSuspense(lazy(() => import('../pages/auth/ForgotPassword')));
export const MobileMoneyLogin = withSuspense(lazy(() => import('../pages/auth/MobileMoneyLogin')));

// Dashboard principal (lazy)
export const Dashboard = withSuspense(lazy(() => import('../pages/Dashboard').then(m => ({ default: m.Dashboard }))));

// Pages Producteur (lazy)
export const ProducerDashboard = withSuspense(lazy(() => import('../pages/producer/ProducerDashboard')));
export const ProducerOffers = withSuspense(lazy(() => import('../pages/producer/ProducerOffers')));
export const ProducerHarvests = withSuspense(lazy(() => import('../pages/producer/ProducerHarvests')));
export const ProducerSales = withSuspense(lazy(() => import('../pages/producer/ProducerSales')));
export const ProducerRevenue = withSuspense(lazy(() => import('../pages/producer/ProducerRevenue')));
export const PriceManagementPage = withSuspense(lazy(() => import('../pages/producer/PriceManagementPage')));
export const ProductionManagementPage = withSuspense(lazy(() => import('../pages/producer/ProductionManagementPage')));
export const VocalInterfacePage = withSuspense(lazy(() => import('../pages/producer/VocalInterfacePage')));
export const OrderManagementPage = withSuspense(lazy(() => import('../pages/producer/OrderManagementPage')));

// Pages Marchand (lazy)
export const MerchantDashboard = withSuspense(lazy(() => import('../pages/merchant/MerchantDashboard')));
export const MerchantSales = withSuspense(lazy(() => import('../pages/merchant/MerchantSales')));
export const MerchantInventory = withSuspense(lazy(() => import('../pages/merchant/MerchantInventory')));
export const MerchantOrders = withSuspense(lazy(() => import('../pages/merchant/MerchantOrders')));
export const MerchantPayments = withSuspense(lazy(() => import('../pages/merchant/MerchantPayments')));
export const MerchantReceiving = withSuspense(lazy(() => import('../pages/merchant/MerchantReceiving')));
export const MerchantSocial = withSuspense(lazy(() => import('../pages/merchant/MerchantSocial')));
export const MerchantSourcing = withSuspense(lazy(() => import('../pages/merchant/MerchantSourcing')));
export const MerchantCredits = withSuspense(lazy(() => import('../pages/merchant/MerchantCredits')));
export const MerchantSalesWorkflow = withSuspense(lazy(() => import('../pages/merchant/MerchantSalesWorkflow')));
export const MerchantNeeds = withSuspense(lazy(() => import('../pages/merchant/MerchantNeeds')));
export const MerchantProfile = withSuspense(lazy(() => import('../pages/merchant/MerchantProfile')));
export const MerchantSettings = withSuspense(lazy(() => import('../pages/merchant/MerchantSettings')));
export const MerchantMobileMoneyDemo = withSuspense(lazy(() => import('../pages/merchant/MerchantMobileMoneyDemo')));
export const MerchantTransactions = withSuspense(lazy(() => import('../pages/merchant/MerchantTransactions')));
export const MerchantSocialProtection = withSuspense(lazy(() => import('../pages/merchant/MerchantSocialProtection')));

// Pages Coopérative (lazy)
export const CooperativeDashboard = withSuspense(lazy(() => import('../pages/cooperative/CooperativeDashboard')));
export const CooperativeOrders = withSuspense(lazy(() => import('../pages/cooperative/CooperativeOrders')));
export const CooperativeDistribution = withSuspense(lazy(() => import('../pages/cooperative/CooperativeDistribution')));
export const CooperativeMembers = withSuspense(lazy(() => import('../pages/cooperative/CooperativeMembers')));
export const CooperativePayments = withSuspense(lazy(() => import('../pages/cooperative/CooperativePayments')));
export const CooperativeNegotiation = withSuspense(lazy(() => import('../pages/cooperative/CooperativeNegotiation')));
export const CooperativeWarehouses = withSuspense(lazy(() => import('../pages/cooperative/CooperativeWarehouses')));
export const CooperativeReceiving = withSuspense(lazy(() => import('../pages/cooperative/CooperativeReceiving')));
export const CooperativePlanning = withSuspense(lazy(() => import('../pages/cooperative/CooperativePlanning')));
export const CooperativeHarvests = withSuspense(lazy(() => import('../pages/cooperative/CooperativeHarvests')));

// Pages Admin (lazy)
export const AdminDashboard = withSuspense(lazy(() => import('../pages/admin/AdminDashboard')));
export const AdminUsers = withSuspense(lazy(() => import('../pages/admin/AdminUsers')));
export const AdminSecurity = withSuspense(lazy(() => import('../pages/admin/AdminSecurity')));
export const AdminReports = withSuspense(lazy(() => import('../pages/admin/AdminReports')));
export const AdminSettings = withSuspense(lazy(() => import('../pages/admin/AdminSettings')));
export const AdminAuditLogs = withSuspense(lazy(() => import('../pages/admin/AdminAuditLogs')));
export const AdminSystemMonitoring = withSuspense(lazy(() => import('../pages/admin/AdminSystemMonitoring')));
export const AdminNotifications = withSuspense(lazy(() => import('../pages/admin/AdminNotifications')));
export const AdminMarketplace = withSuspense(lazy(() => import('../pages/admin/AdminMarketplace')));
export const AdminFinancial = withSuspense(lazy(() => import('../pages/admin/AdminFinancial')));
export const AdminBackup = withSuspense(lazy(() => import('../pages/admin/AdminBackup')));
export const AdminAPIKeys = withSuspense(lazy(() => import('../pages/admin/AdminAPIKeys')));
export const AdminPermissions = withSuspense(lazy(() => import('../pages/admin/AdminPermissions')));
export const AdminHealth = withSuspense(lazy(() => import('../pages/admin/AdminHealth')));
export const AdminPerformance = withSuspense(lazy(() => import('../pages/admin/AdminPerformance')));
export const AdminAlerts = withSuspense(lazy(() => import('../pages/admin/AdminAlerts')));
export const AdminAnalytics = withSuspense(lazy(() => import('../pages/admin/AdminAnalytics')));
export const AdminDisputes = withSuspense(lazy(() => import('../pages/admin/AdminDisputes')));
export const AdminDisputeDetail = withSuspense(lazy(() => import('../pages/admin/AdminDisputeDetail')));
export const AdminReviews = withSuspense(lazy(() => import('../pages/admin/AdminReviews')));

// Pages Marketplace (lazy)
export const Marketplace = withSuspense(lazy(() => import('../pages/marketplace/Marketplace')));

// Pages Litiges (lazy)
export const SubmitDispute = withSuspense(lazy(() => import('../pages/disputes/SubmitDispute')));
export const MediationArbitrage = withSuspense(lazy(() => import('../pages/disputes/MediationArbitrage')));
export const DisputePolicies = withSuspense(lazy(() => import('../pages/disputes/DisputePolicies')));

// Pages Avis (lazy)
export const ReviewsPage = withSuspense(lazy(() => import('../pages/reviews/ReviewsPage')));
export const MyReviewsPage = withSuspense(lazy(() => import('../pages/reviews/MyReviewsPage')));
export const ProductReviewsPage = withSuspense(lazy(() => import('../pages/reviews/ProductReviewsPage')));

// Pages Utilisateur (lazy)
export const UserPreferencesPage = withSuspense(lazy(() => import('../pages/user/UserPreferencesPage').then(m => ({ default: m.UserPreferencesPage }))));
export const RecommendationsPage = withSuspense(lazy(() => import('../pages/user/RecommendationsPage').then(m => ({ default: m.RecommendationsPage }))));
export const ProductComparisonPage = withSuspense(lazy(() => import('../pages/user/ProductComparisonPage').then(m => ({ default: m.ProductComparisonPage }))));
export const NotificationsPage = withSuspense(lazy(() => import('../pages/user/NotificationsPage').then(m => ({ default: m.NotificationsPage }))));

// Pages Formation (lazy)
export const TrainingPage = withSuspense(lazy(() => import('../pages/training/TrainingPage')));
export const ModulePage = withSuspense(lazy(() => import('../pages/training/ModulePage')));
export const VideoPlayerPage = withSuspense(lazy(() => import('../pages/training/VideoPlayerPage')));

// Page 404 (lazy)
export const NotFound = withSuspense(lazy(() => import('../pages/NotFound')));

