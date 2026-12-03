import { CalibrationView } from './math/components/CalibrationView';
import { MathHubView } from './math/components/MathHubView';
import { MathTopicView } from './math/components/MathTopicView';
import { StatsView } from './math/components/StatsView';
import { AuthProvider, useAuth } from './platform/AuthContext';
import { AuthScreen } from './platform/AuthScreen';
import { HubPage } from './platform/HubPage';
import { RoRouteWrapper } from './platform/RoRouteWrapper';
import { ThemeProvider } from './platform/ThemeContext';
import { usePathname } from './platform/router';

function AppRouter() {
  const { ready, session, progress } = useAuth();
  const pathname = usePathname();

  if (!ready && !session) {
    return (
      <div className="notion-shell min-h-screen flex items-center justify-center p-6 text-[14px] text-[#615d59] dark:text-[#a5a8b1]">
        Загрузка gogol.quest...
      </div>
    );
  }

  // Mandatory authentication wall
  if (!session) {
    return <AuthScreen />;
  }

  if (pathname === '/ro' || pathname.startsWith('/ro/')) {
    return <RoRouteWrapper />;
  }

  if (pathname === '/math/calibration') {
    return <CalibrationView />;
  }

  if (pathname === '/math/stats') {
    return <StatsView />;
  }

  if (pathname.startsWith('/math/topic/')) {
    const rawId = Number(pathname.replace('/math/topic/', '').split('/')[0]);
    const topicId = Number.isInteger(rawId) && rawId >= 1 && rawId <= 10 ? rawId : 1;
    return <MathTopicView topicId={topicId} />;
  }

  if (pathname === '/math') {
    if (!progress.cal) {
      return <CalibrationView />;
    }
    return <MathHubView />;
  }

  return <HubPage />;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </ThemeProvider>
  );
}
