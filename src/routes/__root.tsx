import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportAppError } from "../lib/error-reporting";
import { supabase } from "@/integrations/supabase/client";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/BottomNav";
import { SwipeTabs } from "@/components/SwipeTabs";

import { syncQueue } from "@/lib/offline-queue";
import { syncMessageQueue } from "@/lib/message-queue";
import { refreshAnnoncesFromSupabase, startAnnoncesRealtime } from "@/lib/annonces-sync";
import { queryKeys } from "@/lib/query-keys";
import { store } from "@/lib/store";
import { refreshFavoritesFromSupabase } from "@/lib/favorites";
import { refreshProFromSupabase } from "@/lib/boosts";
import { Bell } from "lucide-react";
import { registerPwa } from "@/lib/register-pwa";
import { Toaster } from "@/components/ui/sonner";
import { haptic } from "@/lib/haptics";
import { initTheme } from "@/lib/theme";
import { OfflineIndicator } from "@/components/OfflineIndicator";
import { usePresenceHeartbeat } from "@/hooks/use-presence";



function NotFoundComponent() {
  return (
    <div className="flex min-h-[100dvh] md:min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page introuvable</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Cette page n&apos;existe pas ou a été déplacée.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Accueil
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportAppError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[100dvh] md:min-h-screen items-center justify-center bg-[#F8FAFC] px-4">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-8 max-w-md mx-auto text-center">
        <div className="mx-auto mb-4 text-emerald-800 bg-emerald-50 p-4 rounded-full">
          <Bell className="h-8 w-8" />
        </div>
        <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
          Oups, la page n'a pas pu se charger
        </h1>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          Un problème est survenu. Vous pouvez rafraîchir la page ou retourner à l'accueil.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-emerald-900 hover:bg-emerald-800 text-white px-6 py-2.5 font-medium transition-colors"
          >
            Réessayer
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-slate-200 hover:bg-slate-50 px-6 py-2.5 font-medium text-slate-700 transition-colors"
          >
            Accueil
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#F9FAFB" },
      { title: "Nièta Agro - Cultiver, Élever, Réussir" },
      { name: "description", content: "La plateforme des agriculteurs, éleveurs et acheteurs du Mali. Publiez vos annonces et développez votre activité agricole." },
      { name: "author", content: "Nièta Agro" },
      { name: "application-name", content: "Nièta Agro" },
      { name: "apple-mobile-web-app-title", content: "Nièta Agro" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      { property: "og:title", content: "Nièta Agro - Cultiver, Élever, Réussir" },
      { property: "og:description", content: "La plateforme des agriculteurs, éleveurs et acheteurs du Mali. Publiez vos annonces et développez votre activité agricole." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Nièta Agro - Cultiver, Élever, Réussir" },
      { name: "twitter:description", content: "La plateforme des agriculteurs, éleveurs et acheteurs du Mali. Publiez vos annonces et développez votre activité agricole." },
      { property: "og:image", content: "/apple-touch-icon.png" },
      { name: "twitter:image", content: "/apple-touch-icon.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png?v=3" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png?v=3" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className="font-sans antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var k="agroconnect.theme";var v=localStorage.getItem(k);var d=v==="dark"||(v!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d){document.documentElement.classList.add("dark");var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","#000000");}else{document.documentElement.classList.remove("dark");var m2=document.querySelector('meta[name="theme-color"]');if(m2)m2.setAttribute("content","#F9FAFB");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="bg-slate-100 font-sans antialiased dark:bg-black">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isReels = pathname === "/reels";
  usePresenceHeartbeat();
  const bare =
    pathname === "/auth" ||
    pathname === "/forgot-password" ||
    pathname === "/reset-password" ||
    isReels ||
    pathname === "/admin";

  // Global auth session listener — keeps every page in sync instantly,
  // et déclenche la synchronisation de la file hors-ligne dès qu'un utilisateur est connecté.
  useEffect(() => {
    initTheme();
    registerPwa();
    void queryClient.prefetchQuery({
      queryKey: queryKeys.annonces,
      queryFn: async () => {
        await refreshAnnoncesFromSupabase();
        return store.getState().annonces;
      },
    });
    startAnnoncesRealtime();
    void refreshFavoritesFromSupabase();
    void refreshProFromSupabase();

    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      router.invalidate();
      if (event !== "SIGNED_OUT") {
        void queryClient.invalidateQueries({ queryKey: queryKeys.annonces });
        void syncQueue().then(() =>
          queryClient.invalidateQueries({ queryKey: queryKeys.annonces }),
        );
        void syncMessageQueue();
        void refreshFavoritesFromSupabase();
        void refreshProFromSupabase();
      } else {
        store.replaceFavoris([]);
        store.setProLocal(false);
        void queryClient.invalidateQueries({ queryKey: queryKeys.annonces });
      }
    });
    return () => sub.subscription.unsubscribe();
  }, [router, queryClient]);

  // Retour haptique léger sur toutes les actions tactiles.
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t?.closest) return;
      if (t.closest("button, a, [role='button']")) haptic(8);
    };
    document.addEventListener("pointerdown", onDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  if (bare) {
    const isAdmin = pathname === "/admin";
    const isAuthPage = pathname === "/auth";
    return (
      <QueryClientProvider client={queryClient}>
        <div
          className={
            isAdmin
              ? "w-full min-h-[100dvh] md:min-h-screen flex flex-col overflow-x-hidden bg-slate-50"
              : isAuthPage
                ? "w-full min-h-[100dvh] md:min-h-screen flex flex-col overflow-x-hidden bg-transparent"
                : "w-full max-w-md md:max-w-none mx-auto min-h-[100dvh] md:min-h-screen flex flex-col overflow-x-hidden bg-background"
          }
        >
          <Outlet />
        </div>
        <OfflineIndicator />
        <Toaster position="top-center" richColors closeButton={false} />
      </QueryClientProvider>
    );
  }

  const isAccueil = pathname === "/accueil" || pathname === "/";
  const isExplorer = pathname === "/explorer";
  const isMessages = pathname === "/messages";
  const isPublier = pathname === "/publier";
  const isProfil = pathname === "/profil";
  const isPaiement = pathname === "/paiement";
  const isMesAnnonces = pathname === "/mes-annonces";
  const isFavoris = pathname === "/favoris";
  const isNotifications = pathname === "/notifications";
  const isMeteo = pathname === "/meteo";
  const isPanier = pathname === "/panier";
  const isAnnonce = pathname.startsWith("/annonce/");
  const isSecondaryShell = isProfil || isPaiement || isMesAnnonces || isFavoris || isNotifications || isMeteo;
  /** Pages courtes : main sans scroll fantôme. */
  const isFixedShortPage = isMessages || isPublier;
  const isScrollInnerPage = isPanier || isAnnonce || isSecondaryShell;
  const isAppShell =
    isAccueil ||
    isExplorer ||
    isMessages ||
    isPublier ||
    isPanier ||
    isAnnonce ||
    isSecondaryShell;

  return (
    <QueryClientProvider client={queryClient}>
      {/*
        Shell global : Header + Main (seul scroll) + BottomNav.
        Outer = viewport fixe (pas de scroll document) → BottomNav / Header restent ancrés.
      */}
      <div
        data-accueil-shell={isAppShell ? "" : undefined}
        className={
          isExplorer
            ? "relative flex w-full flex-col bg-slate-100 max-md:h-[100dvh] max-md:min-h-0 max-md:overflow-hidden dark:bg-black md:h-auto md:min-h-screen md:overflow-visible"
            : "relative flex h-[100dvh] min-h-0 w-full flex-col overflow-hidden bg-slate-100 dark:bg-black"
        }
      >
        <AppHeader />

        <main
          data-app-scroll=""
          className={
            isFixedShortPage
              ? isMessages
                ? "w-full min-h-0 flex-1 overflow-hidden overflow-x-hidden bg-transparent pb-24 max-md:pb-[calc(8rem+env(safe-area-inset-bottom,0px))] max-md:px-0 md:bg-gray-50 md:px-8 md:pb-0 lg:px-12"
                : "w-full min-h-0 flex-1 overflow-hidden overflow-x-hidden bg-transparent pb-24 max-md:pb-[calc(8rem+env(safe-area-inset-bottom,0px))] md:pb-6"
              : isAccueil
                ? "w-full min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain bg-transparent pb-24 max-md:pb-[calc(8rem+env(safe-area-inset-bottom,0px))] no-scrollbar max-md:[&::-webkit-scrollbar]:hidden max-md:[-ms-overflow-style:none] max-md:[scrollbar-width:none] md:h-screen md:overflow-hidden md:bg-gray-50 md:pb-0"
                : isExplorer
                  ? "w-full overflow-y-auto overflow-x-hidden overscroll-contain bg-transparent pb-24 max-md:pb-[calc(8rem+env(safe-area-inset-bottom,0px))] no-scrollbar max-md:min-h-0 max-md:flex-1 md:h-auto md:min-h-screen md:overflow-y-auto md:pb-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                  : "w-full min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain bg-transparent pb-24 max-md:pb-[calc(8rem+env(safe-area-inset-bottom,0px))] no-scrollbar max-md:px-0 md:bg-gray-50 md:px-8 md:pb-8 lg:px-12 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          }
        >
          <div
            className={
              isAppShell && !isScrollInnerPage
                ? isExplorer
                  ? "mx-auto w-full max-md:flex max-md:flex-col max-md:pb-0 max-md:px-0 md:block md:h-auto md:min-h-screen md:w-full md:overflow-y-auto md:pb-8"
                  : isAccueil
                    ? "flex h-full min-h-0 w-full max-w-none max-md:h-auto max-md:flex-col max-md:pb-0 max-md:px-0 md:h-screen md:overflow-hidden"
                    : isMessages
                      ? "mx-auto flex h-full min-h-0 w-full max-md:flex-col max-md:pb-0 max-md:px-0 md:h-full md:min-h-0 md:w-full md:flex-col md:overflow-hidden"
                      : "mx-auto w-full max-md:flex max-md:min-h-0 max-md:flex-col max-md:pb-0 max-md:px-0 md:flex md:min-h-full md:w-full md:flex-col md:pb-6"
                : isSecondaryShell
                  ? "mx-auto w-full px-4 max-md:pt-[var(--mobile-header-h)] max-md:pb-4 md:w-full md:px-0 md:pt-16 md:pb-8"
                  : isPanier || isAnnonce
                    ? "mx-auto w-full px-4 max-md:max-w-4xl max-md:pt-[var(--mobile-header-h)] max-md:pb-4 md:w-full md:max-w-none md:px-0 md:pt-16 md:pb-8"
                    : "mx-auto w-full px-4 pt-4 max-md:pb-4 md:w-full md:px-0 md:pb-10"
            }
          >
            <SwipeTabs pathname={pathname}>
                <Outlet />
              </SwipeTabs>
          </div>
        </main>

        <BottomNav />
      </div>

      <OfflineIndicator />
      <Toaster position="top-center" richColors closeButton={false} />
    </QueryClientProvider>
  );
}

