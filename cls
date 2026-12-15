[33mcommit 5b5782ea607404eda8eaddb3d46e15a35b53d7bb[m[33m ([m[1;36mHEAD[m[33m -> [m[1;32mmain[m[33m, [m[1;31morigin/main[m[33m)[m
Author: Paul KONE <paulsinakone@gmail.com>
Date:   Sun Dec 13 18:02:13 2026 +0100

    Nièta Agro clean build - VITE_DATA_SOURCE=api, Supabase bqvcdesuvloburyzezxx

 .gitignore                                         |    43 [32m+[m
 .prettierignore                                    |     8 [32m+[m
 .prettierrc                                        |     6 [32m+[m
 AGENTS.md                                          |    11 [32m+[m
 components.json                                    |    22 [32m+[m
 package-lock.json                                  | 10226 [32m+++++++++++++++++++[m
 package.json                                       |    62 [32m+[m
 public/agro-connect-logo-transparent.png           |   Bin [31m0[m -> [32m994402[m bytes
 public/apple-touch-icon.png                        |   Bin [31m0[m -> [32m18661[m bytes
 public/favicon.png                                 |   Bin [31m0[m -> [32m61849[m bytes
 public/hero-agrobusiness.jpg                       |   Bin [31m0[m -> [32m171328[m bytes
 public/hero-banner.png                             |   Bin [31m0[m -> [32m107365[m bytes
 public/hero-banner.png.png                         |   Bin [31m0[m -> [32m107365[m bytes
 public/icons/icon-192.png                          |   Bin [31m0[m -> [32m20353[m bytes
 public/icons/icon-256.png                          |   Bin [31m0[m -> [32m28402[m bytes
 public/icons/icon-384.png                          |   Bin [31m0[m -> [32m44615[m bytes
 public/icons/icon-512.png                          |   Bin [31m0[m -> [32m61849[m bytes
 public/icons/icon-maskable-512.png                 |   Bin [31m0[m -> [32m42829[m bytes
 public/image/hero-agrobusiness.jpg.png             |   Bin [31m0[m -> [32m171328[m bytes
 public/image/hero-harvest.jpg                      |   Bin [31m0[m -> [32m1332408[m bytes
 public/image/mali-colors.jpg                       |   Bin [31m0[m -> [32m2261818[m bytes
 public/images/banner-explorer.jpg                  |   Bin [31m0[m -> [32m216646[m bytes
 public/images/coq-bas-gauche.png                   |   Bin [31m0[m -> [32m47854[m bytes
 public/images/coq-haut-droit.png                   |   Bin [31m0[m -> [32m45232[m bytes
 public/images/coq-haut-gauche.png                  |   Bin [31m0[m -> [32m21269[m bytes
 public/images/hero-harvest.jpg                     |   Bin [31m0[m -> [32m1332408[m bytes
 public/images/hero-harvest.jpg.jpg                 |   Bin [31m0[m -> [32m1332408[m bytes
 public/images/hero-mali.jpg                        |   Bin [31m0[m -> [32m130636[m bytes
 public/images/hero-mali.jpg.jpeg                   |   Bin [31m0[m -> [32m130636[m bytes
 public/images/mali-colors.jpg                      |   Bin [31m0[m -> [32m2261818[m bytes
 public/images/mali-colors.jpg.jpg                  |   Bin [31m0[m -> [32m2261818[m bytes
 public/images/mali-landscape.jpg                   |   Bin [31m0[m -> [32m404039[m bytes
 public/images/poule-bas-droite.png                 |   Bin [31m0[m -> [32m35415[m bytes
 public/images/publictroupeau.png                   |   Bin [31m0[m -> [32m1256943[m bytes
 public/images/sorgho.png                           |   Bin [31m0[m -> [32m9380[m bytes
 public/images/troupeau-final.png                   |   Bin [31m0[m -> [32m156425[m bytes
 public/manifest.webmanifest                        |    19 [32m+[m
 src/assets/logo-login.png                          |   Bin [31m0[m -> [32m99739[m bytes
 src/components/AccueilHome.tsx                     |   432 [32m+[m
 src/components/AgroSkeleton.tsx                    |    52 [32m+[m
 src/components/AmbientSoundToggle.tsx              |   112 [32m+[m
 src/components/AnnonceCard.tsx                     |   239 [32m+[m
 src/components/AnnonceForm.tsx                     |  1909 [32m++++[m
 src/components/AppHeader.tsx                       |   329 [32m+[m
 src/components/AppModal.tsx                        |   176 [32m+[m
 src/components/BottomNav.tsx                       |   254 [32m+[m
 src/components/BrandMark.tsx                       |    86 [32m+[m
 src/components/CharteModal.tsx                     |   125 [32m+[m
 src/components/CountryDialSelect.tsx               |    96 [32m+[m
 src/components/CoverAdjustSheet.tsx                |   266 [32m+[m
 src/components/EmptyState.tsx                      |    99 [32m+[m
 src/components/HeaderCartButton.tsx                |    30 [32m+[m
 src/components/HeroBanner.tsx                      |    61 [32m+[m
 src/components/MaliLeafLogo.tsx                    |    40 [32m+[m
 src/components/MaliRegionMap.tsx                   |   281 [32m+[m
 src/components/MarketReelsStrip.tsx                |   118 [32m+[m
 src/components/OfflineIndicator.tsx                |    66 [32m+[m
 src/components/PageBackButton.tsx                  |    52 [32m+[m
 src/components/PageListingBanner.tsx               |    49 [32m+[m
 src/components/PeulHerderVisual.tsx                |    53 [32m+[m
 src/components/ProfileAccountDrawer.tsx            |   131 [32m+[m
 src/components/ProgressiveImage.tsx                |    53 [32m+[m
 src/components/Skeleton.tsx                        |   141 [32m+[m
 src/components/SwipeTabs.tsx                       |    63 [32m+[m
 src/components/TrustBadges.tsx                     |    94 [32m+[m
 src/components/UpgradeToProModal.tsx               |   208 [32m+[m
 src/components/VoiceSearchButton.tsx               |   151 [32m+[m
 .../cooperative/CooperativeCreateForm.tsx          |    49 [32m+[m
 .../cooperative/CooperativeDashboard.tsx           |    71 [32m+[m
 src/components/cooperative/CooperativeMembres.tsx  |    60 [32m+[m
 src/components/cooperative/CooperativeTabs.tsx     |   211 [32m+[m
 src/components/layout/Footer.tsx                   |    93 [32m+[m
 src/components/messaging/MessagingLayout.tsx       |    34 [32m+[m
 src/components/motion.tsx                          |   117 [32m+[m
 src/components/ui/badge.tsx                        |    32 [32m+[m
 src/components/ui/checkbox.tsx                     |    26 [32m+[m
 src/components/ui/input.tsx                        |    22 [32m+[m
 src/components/ui/label.tsx                        |    21 [32m+[m
 src/components/ui/sheet.tsx                        |   122 [32m+[m
 src/components/ui/sonner.tsx                       |    23 [32m+[m
 src/components/ui/switch.tsx                       |    27 [32m+[m
 src/components/ui/tabs.tsx                         |    53 [32m+[m
 src/data/config.ts                                 |    27 [32m+[m
 src/data/index.ts                                  |     8 [32m+[m
 src/data/mocks/annonces.ts                         |   313 [32m+[m
 src/data/mocks/index.ts                            |     7 [32m+[m
 src/hooks/use-admin-hooks.ts                       |    16 [32m+[m
 src/hooks/use-annonces-query.ts                    |    54 [32m+[m
 src/hooks/use-conversations-query.ts               |    40 [32m+[m
 src/hooks/use-mobile.tsx                           |    19 [32m+[m
 src/hooks/use-offline-sync.ts                      |    47 [32m+[m
 src/hooks/use-presence.ts                          |    67 [32m+[m
 src/hooks/useAgroData.ts                           |   214 [32m+[m
 src/hooks/usePlanStatus.ts                         |    66 [32m+[m
 src/integrations/supabase/auth-attacher.ts         |    15 [32m+[m
 src/integrations/supabase/auth-middleware.ts       |   109 [32m+[m
 src/integrations/supabase/client.server.ts         |    69 [32m+[m
 src/integrations/supabase/client.ts                |    72 [32m+[m
 src/integrations/supabase/types.ts                 |   990 [32m++[m
 src/lib/admin.ts                                   |   417 [32m+[m
 src/lib/annonce-draft.ts                           |    71 [32m+[m
 src/lib/annonces-sync.ts                           |   279 [32m+[m
 src/lib/audio-message.ts                           |    30 [32m+[m
 src/lib/auth-delivery.ts                           |    58 [32m+[m
 src/lib/auth-redirect.ts                           |    75 [32m+[m
 src/lib/blob-store.ts                              |    65 [32m+[m
 src/lib/boosts.ts                                  |    56 [32m+[m
 src/lib/cooperative.ts                             |   293 [32m+[m
 src/lib/countries.ts                               |    99 [32m+[m
 src/lib/currency.ts                                |    20 [32m+[m
 src/lib/demo-annonces.ts                           |     5 [32m+[m
 src/lib/demo-auth.ts                               |    74 [32m+[m
 src/lib/error-capture.ts                           |    27 [32m+[m
 src/lib/error-page.ts                              |    30 [32m+[m
 src/lib/error-reporting.ts                         |    42 [32m+[m
 src/lib/favorites.ts                               |   172 [32m+[m
 src/lib/feedback.ts                                |    18 [32m+[m
 src/lib/geo-ues.ts                                 |    94 [32m+[m
 src/lib/haptics.ts                                 |    19 [32m+[m
 src/lib/image-compress.ts                          |   159 [32m+[m
 src/lib/image-enhance.ts                           |   121 [32m+[m
 src/lib/kyc.ts                                     |    68 [32m+[m
 src/lib/lang.ts                                    |   145 [32m+[m
 src/lib/listing-reports.ts                         |    17 [32m+[m
 src/lib/mali-cercles.ts                            |    69 [32m+[m
 src/lib/mali-map.ts                                |   122 [32m+[m
 src/lib/mali-regions.ts                            |    57 [32m+[m
 src/lib/mali-weather.ts                            |    70 [32m+[m
 src/lib/message-queue.ts                           |   169 [32m+[m
 src/lib/messages-demo.ts                           |   259 [32m+[m
 src/lib/messaging.ts                               |   359 [32m+[m
 src/lib/notifications.ts                           |   144 [32m+[m
 src/lib/offers.ts                                  |    67 [32m+[m
 src/lib/offline-idb.ts                             |   116 [32m+[m
 src/lib/offline-queue.ts                           |   234 [32m+[m
 src/lib/panier.ts                                  |   111 [32m+[m
 src/lib/phone.ts                                   |    32 [32m+[m
 src/lib/presence.ts                                |   150 [32m+[m
 src/lib/pro-pricing.ts                             |    19 [32m+[m
 src/lib/query-client.ts                            |    28 [32m+[m
 src/lib/query-keys.ts                              |     6 [32m+[m
 src/lib/reels.ts                                   |   119 [32m+[m
 src/lib/register-pwa.ts                            |    40 [32m+[m
 src/lib/safe-return.ts                             |    34 [32m+[m
 src/lib/splash-sound.ts                            |    68 [32m+[m
 src/lib/staff-access.ts                            |    39 [32m+[m
 src/lib/store.ts                                   |   298 [32m+[m
 src/lib/theme.ts                                   |    55 [32m+[m
 src/lib/use-admin.ts                               |    41 [32m+[m
 src/lib/use-session.ts                             |    24 [32m+[m
 src/lib/utils.ts                                   |     6 [32m+[m
 src/lib/vendeur-badge.ts                           |    31 [32m+[m
 src/lib/video-compress.ts                          |   193 [32m+[m
 src/routeTree.gen.ts                               |   478 [32m+[m
 src/router.tsx                                     |    17 [32m+[m
 src/routes/README.md                               |    21 [32m+[m
 src/routes/__root.tsx                              |   328 [32m+[m
 src/routes/_authenticated/cooperative.tsx          |   193 [32m+[m
 src/routes/_authenticated/mes-annonces.tsx         |   499 [32m+[m
 src/routes/_authenticated/messages.tsx             |  2074 [32m++++[m
 src/routes/_authenticated/paiement.tsx             |   517 [32m+[m
 src/routes/_authenticated/profil.tsx               |  2229 [32m++++[m
 src/routes/_authenticated/publier.tsx              |    78 [32m+[m
 src/routes/_authenticated/route.tsx                |    48 [32m+[m
 src/routes/accueil.tsx                             |    16 [32m+[m
 src/routes/admin.tsx                               |   748 [32m++[m
 src/routes/annonce.$id.tsx                         |  1579 [32m+++[m
 src/routes/auth.tsx                                |   973 [32m++[m
 src/routes/explorer.tsx                            |   948 [32m++[m
 src/routes/favoris.tsx                             |    52 [32m+[m
 src/routes/forgot-password.tsx                     |   107 [32m+[m
 src/routes/index.tsx                               |    16 [32m+[m
 src/routes/meteo.tsx                               |   170 [32m+[m
 src/routes/notifications.tsx                       |   221 [32m+[m
 src/routes/panier.tsx                              |   401 [32m+[m
 src/routes/reels.tsx                               |   149 [32m+[m
 src/routes/reset-password.tsx                      |   152 [32m+[m
 src/server.ts                                      |    59 [32m+[m
 src/start.ts                                       |    24 [32m+[m
 src/styles.css                                     |   839 [32m++[m
 src/vite-env.d.ts                                  |    12 [32m+[m
 tsconfig.json                                      |    27 [32m+[m
 vercel.json                                        |     4 [32m+[m
 vite.config.ts                                     |    72 [32m+[m
 184 files changed, 37722 insertions(+)
