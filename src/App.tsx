import { type ReactNode, useEffect, lazy, Suspense } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, useLocation, Router as WouterRouter, Redirect } from 'wouter';
import { I18nProvider } from '@/lib/i18n';
import AppLayout from '@/components/layout/AppLayout';

import Home from '@/pages/Home';
import Solutions from '@/pages/Solutions';
import SolutionDetail from '@/pages/SolutionDetail';
import Capabilities from '@/pages/Capabilities';
import Experience from '@/pages/Experience';
import HowWeWork from '@/pages/HowWeWork';
import About from '@/pages/About';
import Build from '@/pages/Build';
import Faq from '@/pages/Faq';
import Contact from '@/pages/Contact';
import Legal from '@/pages/Legal';
import NotFound from '@/pages/not-found';

const StoreDemo      = lazy(() => import('@/pages/demos/StoreDemo'));
const RestaurantDemo = lazy(() => import('@/pages/demos/RestaurantDemo'));
const SchoolDemo     = lazy(() => import('@/pages/demos/SchoolDemo'));
const ClinicDemo     = lazy(() => import('@/pages/demos/ClinicDemo'));
const StadiumDemo    = lazy(() => import('@/pages/demos/StadiumDemo'));
const RealEstateDemo = lazy(() => import('@/pages/demos/RealEstateDemo'));
const PosDemo        = lazy(() => import('@/pages/demos/PosDemo'));
const ChatbotDemo    = lazy(() => import('@/pages/demos/ChatbotDemo'));
const WarehouseDemo  = lazy(() => import('@/pages/demos/WarehouseDemo'));
const SaasDemo       = lazy(() => import('@/pages/demos/SaasDemo'));
const SportsDemo     = lazy(() => import('@/pages/demos/SportsDemo'));
const AiVideoDemo    = lazy(() => import('@/pages/demos/AiVideoDemo'));
const AqariDemo      = lazy(() => import('@/pages/demos/AqariDemo'));
const BarberDemo     = lazy(() => import('@/pages/demos/BarberDemo'));

const queryClient = new QueryClient();

function DemoLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-muted-foreground">جاري تحميل التجربة...</p>
      </div>
    </div>
  );
}

function DemosRedirect({ params }: { params: { lang: string } }) {
  return <Redirect to={`/${params.lang}/experience`} />;
}

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, [location]);
  return null;
}

function Routes() {
  const [location] = useLocation();

  // Experience sub-routes bypass AppLayout (they have their own shell header)
  if (/\/(ar|en)\/experience\/.+/.test(location)) {
    return (
      <Suspense fallback={<DemoLoader />}>
        <Switch>
          <Route path="/:lang/experience/store"      component={StoreDemo} />
          <Route path="/:lang/experience/restaurant" component={RestaurantDemo} />
          <Route path="/:lang/experience/school"     component={SchoolDemo} />
          <Route path="/:lang/experience/clinic"     component={ClinicDemo} />
          <Route path="/:lang/experience/stadium"    component={StadiumDemo} />
          <Route path="/:lang/experience/realestate" component={AqariDemo} />
          <Route path="/:lang/experience/pos"        component={PosDemo} />
          <Route path="/:lang/experience/chatbot"    component={ChatbotDemo} />
          <Route path="/:lang/experience/warehouse"  component={WarehouseDemo} />
          <Route path="/:lang/experience/saas"       component={SaasDemo} />
          <Route path="/:lang/experience/sports"     component={SportsDemo} />
          <Route path="/:lang/experience/aivideo"    component={AiVideoDemo} />
          <Route path="/:lang/experience/aqari"      component={RealEstateDemo} />
          <Route path="/:lang/experience/barber"     component={BarberDemo} />
        </Switch>
      </Suspense>
    );
  }

  return (
    <AppLayout>
      <Switch>
        <Route path="/"                            component={() => <Redirect to="/ar" />} />
        <Route path="/:lang"                       component={Home} />
        <Route path="/:lang/solutions"             component={Solutions} />
        <Route path="/:lang/solutions/:slug"       component={SolutionDetail} />
        <Route path="/:lang/capabilities"          component={Capabilities} />
        <Route path="/:lang/experience"            component={Experience} />
        <Route path="/:lang/demos"                 component={DemosRedirect} />
        <Route path="/:lang/how-we-work"           component={HowWeWork} />
        <Route path="/:lang/about"                 component={About} />
        <Route path="/:lang/build"                 component={Build} />
        <Route path="/:lang/faq"                   component={Faq} />
        <Route path="/:lang/contact"               component={Contact} />
        <Route path="/:lang/privacy"               component={Legal} />
        <Route path="/:lang/terms"                 component={Legal} />
        <Route                                     component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <ScrollToTop />
          <RoutedErrorBoundary>
            <I18nProvider>
              <Routes />
            </I18nProvider>
          </RoutedErrorBoundary>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
