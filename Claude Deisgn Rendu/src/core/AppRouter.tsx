// src/core/AppRouter.tsx
// iOS-style stack navigator: push pages from the right with a quick spring,
// pop with reverse. The store holds the stack; this component just animates it.

import React from 'react';
import { useStore, RouteName, RouteFrame } from '../stores/useStore';

// Screens
import { SplashScreen }            from '../screens/SplashScreen';
import { OnboardingScreen }        from '../screens/OnboardingScreen';
import { AuthHubScreen }           from '../screens/AuthHubScreen';
import { ProfileBuilderScreen }    from '../screens/ProfileBuilderScreen';
import { ProfileLoaderScreen }     from '../screens/ProfileLoaderScreen';
import { HomeScreen }              from '../screens/HomeScreen';
import { CalendarScreen }          from '../screens/CalendarScreen';
import { AnalyticsScreen }         from '../screens/AnalyticsScreen';
import { ProfileScreen }           from '../screens/ProfileScreen';
import { SettingsScreen }          from '../screens/SettingsScreen';
import { SessionTypeScreen }       from '../screens/SessionTypeScreen';
import { ExercisePickerScreen }    from '../screens/ExercisePickerScreen';
import { ActiveSessionScreen }     from '../screens/ActiveSessionScreen';
import { SessionSummaryScreen }    from '../screens/SessionSummaryScreen';
import { ExerciseDetailScreen }    from '../screens/ExerciseDetailScreen';
import { BodyMetricsScreen }       from '../screens/BodyMetricsScreen';
import { BodyMetricInputScreen }   from '../screens/BodyMetricInputScreen';
import { HealthScreen }            from '../screens/HealthScreen';
import { PhotosScreen }            from '../screens/PhotosScreen';
import { NutritionScreen }         from '../screens/NutritionScreen';
import { ShoppingListScreen }      from '../screens/ShoppingListScreen';
import { SocialScreen }            from '../screens/SocialScreen';
import { FriendProfileScreen }     from '../screens/FriendProfileScreen';
import { BadgesScreen }            from '../screens/BadgesScreen';
import { AiCoachScreen }           from '../screens/AiCoachScreen';
import { IntegrationsScreen }      from '../screens/IntegrationsScreen';
import { PrivacyPolicyScreen }     from '../screens/PrivacyPolicyScreen';
import { TermsOfServiceScreen }    from '../screens/TermsOfServiceScreen';
import { DeleteAccountScreen }     from '../screens/DeleteAccountScreen';
import { OfflineScreen }           from '../screens/OfflineScreen';
import { NotFoundScreen }          from '../screens/NotFoundScreen';

// Global overlays
import { PaywallSheet }            from '../components/sheets/PaywallSheet';
import { AiCoachSheet }            from '../components/sheets/AiCoachSheet';
import { ConfirmSheet }            from '../components/sheets/ConfirmSheet';
import { PermissionSheet }         from '../components/sheets/PermissionSheet';
import { WarmupSheet }             from '../components/sheets/WarmupSheet';
import { RestPill }                from '../components/RestPill';
import { TabBar }                  from '../components/TabBar';
import { ErrorBoundary }           from '../components/ErrorBoundary';

const screens: Record<RouteName, React.FC<{ params?: Record<string, unknown> }>> = {
  splash: SplashScreen,
  onboarding: OnboardingScreen,
  auth: AuthHubScreen,
  profile_builder: ProfileBuilderScreen,
  profile_loader: ProfileLoaderScreen,
  home: HomeScreen,
  calendar: CalendarScreen,
  analytics: AnalyticsScreen,
  profile: ProfileScreen,
  settings: SettingsScreen,
  session_type: SessionTypeScreen,
  exercise_picker: ExercisePickerScreen,
  active_session: ActiveSessionScreen,
  session_summary: SessionSummaryScreen,
  exercise_detail: ExerciseDetailScreen,
  body_metrics: BodyMetricsScreen,
  body_metric_input: BodyMetricInputScreen,
  health: HealthScreen,
  photos: PhotosScreen,
  nutrition: NutritionScreen,
  shopping_list: ShoppingListScreen,
  social: SocialScreen,
  friend_profile: FriendProfileScreen,
  badges: BadgesScreen,
  ai_coach: AiCoachScreen,
  integrations: IntegrationsScreen,
  privacy: PrivacyPolicyScreen,
  terms: TermsOfServiceScreen,
  delete_account: DeleteAccountScreen,
  offline: OfflineScreen,
  not_found: NotFoundScreen,
};

const tabRoutes: RouteName[] = ['home', 'calendar', 'analytics', 'profile'];

export function AppRouter() {
  const stack = useStore((s) => s.stack);
  const isOnline = useStore((s) => s.isOnline);
  const top = stack[stack.length - 1];
  const onTabRoute = tabRoutes.includes(top.name);

  return (
    <ErrorBoundary>
      <div style={{
        position: 'fixed', inset: 0,
        background: 'var(--tnf-bg)',
        overflow: 'hidden',
      }}>
        {/* Page stack — only render the current one; iOS-like simplicity for prototype. */}
        <PageFrame key={top.ts + top.name} frame={top} />

        {/* Offline banner */}
        {!isOnline && <OfflineBanner />}

        {/* Floating UI — only over tab routes */}
        {onTabRoute && <TabBar />}
        <RestPill />

        {/* Global sheets */}
        <PaywallSheet />
        <AiCoachSheet />
        <ConfirmSheet />
        <PermissionSheet />
        <WarmupSheet />
      </div>
    </ErrorBoundary>
  );
}

function PageFrame({ frame }: { frame: RouteFrame }) {
  const Screen = screens[frame.name] || NotFoundScreen;
  return (
    <div className="tnf-page-enter" style={{
      position: 'absolute', inset: 0,
      background: 'var(--tnf-bg)', overflow: 'hidden',
      willChange: 'transform',
    }}>
      <Screen params={frame.params} />
    </div>
  );
}

function OfflineBanner() {
  return (
    <div style={{
      position: 'absolute',
      top: 'calc(var(--tnf-safe-top) + 4px)', left: 12, right: 12,
      padding: '8px 14px', borderRadius: 999,
      background: 'rgba(10,10,11,0.92)', backdropFilter: 'blur(20px)',
      color: '#fff', fontSize: 12, fontWeight: 600, textAlign: 'center',
      zIndex: 80,
    }}>Hors-ligne · les données sont sauvegardées localement</div>
  );
}
