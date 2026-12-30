/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { APIProvider } from '@vis.gl/react-google-maps';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { ResidenceCollection } from './components/ResidenceCollection';
import { ShowUnitSection } from './components/ShowUnitSection';
import { InteractiveMasterplan } from './components/InteractiveMasterplan';
import { PhotoGallery } from './components/PhotoGallery';
import { TestimonialSection } from './components/TestimonialSection';
import { KprCalculator } from './components/KprCalculator';
import { PropertyArticlesSection } from './components/PropertyArticlesSection';
import { LocationConnectivity } from './components/LocationConnectivity';
import { DeveloperHeritage } from './components/DeveloperHeritage';
import { Footer } from './components/Footer';
import { FloorPlanModal } from './components/FloorPlanModal';
import { BookingTourModal } from './components/BookingTourModal';
import { OfficialPdfModal } from './components/OfficialPdfModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { AdSenseSlot } from './components/AdSenseSlot';
import { AdSenseSettingsModal } from './components/AdSenseSettingsModal';
import { GoogleMapsPlaceFetcher } from './components/GoogleMapsLiveBridge';
import { ResidenceUnit, EstateLot } from './data/residenceData';
import {
  OWNER_EMAIL,
  isOwnerAccount,
  signInAsOwner,
  signOutOwner,
  subscribeToAuth,
  testFirestoreConnection,
} from './services/firebase';
import { fetchAdSenseSettings, saveAdSenseSettings } from './services/cmsService';
import {
  AdSenseConfig,
  DEFAULT_ADSENSE_CONFIG,
  syncAdSenseScript,
} from './services/adsenseService';
import {
  CloudMediaItem,
  DEFAULT_LOCATION_SETTINGS,
  LiveGooglePlaceData,
  LocationSyncSettings,
  subscribeToLocationSettings,
  subscribeToMediaItems,
} from './services/googleMapsSync';

const GOOGLE_MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();

export default function App() {
  const [selectedUnitForDetail, setSelectedUnitForDetail] = useState<ResidenceUnit | null>(null);
  const [selectedUnitForKpr, setSelectedUnitForKpr] = useState<ResidenceUnit | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingUnit, setBookingUnit] = useState<ResidenceUnit | null>(null);
  const [bookingLot, setBookingLot] = useState<EstateLot | null>(null);
  const [isSitePlanModalOpen, setIsSitePlanModalOpen] = useState(false);

  // Owner Auth & AdSense Monetization State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [adsenseConfig, setAdsenseConfig] = useState<AdSenseConfig>(DEFAULT_ADSENSE_CONFIG);
  const [isAdSenseModalOpen, setIsAdSenseModalOpen] = useState(false);

  // Google Maps Platform Live Sync + Real-Time Media (Photos & Videos) State
  const [locationSettings, setLocationSettings] = useState<LocationSyncSettings>(
    DEFAULT_LOCATION_SETTINGS
  );
  const [livePlace, setLivePlace] = useState<LiveGooglePlaceData | null>(null);
  const [mapsSyncStatus, setMapsSyncStatus] = useState<'idle' | 'loading' | 'synced' | 'error'>(
    'idle'
  );
  const [mapsRefreshToken, setMapsRefreshToken] = useState(0);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [cloudMedia, setCloudMedia] = useState<CloudMediaItem[]>([]);

  const isOwner = isOwnerAccount(currentUser);
  const hasMapsApiKey = GOOGLE_MAPS_API_KEY.length > 0;

  useEffect(() => {
    testFirestoreConnection();

    const unsubscribeAuth = subscribeToAuth((user) => {
      setCurrentUser(user);
      setAuthLoading(false);
    });

    const unsubscribeLocation = subscribeToLocationSettings((nextLoc) => {
      setLocationSettings(nextLoc);
    });

    fetchAdSenseSettings()
      .then((cfg) => {
        setAdsenseConfig(cfg);
        syncAdSenseScript(cfg);
      })
      .catch((err) => {
        console.warn('AdSense settings init fallback:', err);
      });

    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);

    return () => {
      unsubscribeAuth();
      unsubscribeLocation();
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    const unsubscribeMedia = subscribeToMediaItems(isOwner, (items) => {
      setCloudMedia(items);
    });
    return () => unsubscribeMedia();
  }, [isOwner]);

  const handleRefreshMapsSync = () => {
    setMapsRefreshToken((prev) => prev + 1);
  };

  const handleSaveAdSense = async (nextConfig: AdSenseConfig) => {
    const saved = await saveAdSenseSettings(nextConfig, currentUser);
    setAdsenseConfig(saved);
    syncAdSenseScript(saved);
  };

  const handleOwnerLogin = async () => {
    await signInAsOwner();
  };

  const handleOwnerLogout = async () => {
    await signOutOwner();
    setIsAdSenseModalOpen(false);
  };

  const handleOpenBooking = (unit?: ResidenceUnit | null, lot?: EstateLot | null) => {
    setBookingUnit(unit || null);
    setBookingLot(lot || null);
    setIsBookingOpen(true);
  };

  const handleOpenSitePlan = () => {
    setIsSitePlanModalOpen(true);
  };

  const handleJumpToKpr = () => {
    const kprSection = document.getElementById('simulasi-kpr');
    if (kprSection) {
      kprSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectForKpr = (unit: ResidenceUnit) => {
    setSelectedUnitForKpr(unit);
    handleJumpToKpr();
  };

  const handleExploreCollection = () => {
    const section = document.getElementById('koleksi-unit');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenOwnerPanel = async () => {
    if (isOwner) {
      setIsAdSenseModalOpen(true);
      return;
    }
    const articlesEl = document.getElementById('artikel-properti');
    if (articlesEl) {
      articlesEl.scrollIntoView({ behavior: 'smooth' });
    }
    if (!currentUser) {
      try {
        await handleOwnerLogin();
      } catch {
        // User cancelled login popup
      }
    }
  };

  const appTree = (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-emerald-700 selection:text-white relative">
      {/* Headless Live Google Maps Place & Photo Sync Bridge */}
      {hasMapsApiKey && !mapsQuotaExceeded && (
        <GoogleMapsPlaceFetcher
          settings={locationSettings}
          refreshToken={mapsRefreshToken}
          onPlaceUpdate={setLivePlace}
          onSyncStatusChange={(status) => setMapsSyncStatus(status)}
        />
      )}

      {/* Subtle Clean Architectural Background Wash */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[640px] bg-[radial-gradient(ellipse_at_center,rgba(4,120,87,0.035)_0%,transparent_70%)]" />
        <div className="absolute top-[38%] -right-40 w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(154,116,52,0.03)_0%,transparent_65%)]" />
        <div className="absolute top-[70%] -left-40 w-[640px] h-[640px] bg-[radial-gradient(circle,rgba(4,120,87,0.025)_0%,transparent_65%)]" />
      </div>

      {/* Main App Content Container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Case A Demo Key Quota Notice Banner (only rendered if Maps quota is reached) */}
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        {/* Fixed Navbar */}
        <Navbar
          onOpenBooking={() => handleOpenBooking()}
          onOpenPdfViewer={handleOpenSitePlan}
        />

        <main className="flex-1">
          {/* Photo-First Hero Section (Podomoro / Summarecon Architectural Showcase Style) */}
          <HeroSection
            onExploreCollection={handleExploreCollection}
            onOpenBooking={() => handleOpenBooking()}
            onOpenPdfViewer={handleOpenSitePlan}
          />

          {/* 4 Pillars & Kawasan Features */}
          <PhilosophySection />

          {/* Residence Collection 2-Lantai (Tipe 90/98, 90/84, 90/72) */}
          <ResidenceCollection
            onSelectUnit={(unit) => setSelectedUnitForDetail(unit)}
            onSelectForKpr={handleSelectForKpr}
            onSelectForBooking={(unit) => handleOpenBooking(unit)}
          />

          {/* Official 2D Floor Plan Layout & 3D Show Unit Interior (2 Alternatives: Classic & Minimalis) */}
          <ShowUnitSection
            onOpenBooking={() => handleOpenBooking()}
            onOpenKpr={handleJumpToKpr}
          />

          {/* Real Site Plan & Rencana Tapak DPUPR Viewer with Lot Inspector */}
          <InteractiveMasterplan
            onSelectLotBooking={(lot) => handleOpenBooking(null, lot)}
            onSelectLotKpr={handleSelectForKpr}
            onOpenPdfViewer={handleOpenSitePlan}
          />

          {/* KPR Calculator (6 Official Partner Banks + Flexible Rate) */}
          <KprCalculator
            selectedUnitProp={selectedUnitForKpr}
            onOpenBooking={() => handleOpenBooking(selectedUnitForKpr)}
            onOpenSitePlan={handleOpenSitePlan}
          />

          {/* Google AdSense Top Leaderboard Slot (Active when configured by owner) */}
          <AdSenseSlot
            position="top"
            config={adsenseConfig}
            isOwner={isOwner}
            onOpenSettings={() => setIsAdSenseModalOpen(true)}
          />

          {/* 20 Property Articles & Owner-Only Live CMS */}
          <PropertyArticlesSection
            currentUser={currentUser}
            isOwner={isOwner}
            authLoading={authLoading}
            onOwnerLogin={handleOwnerLogin}
            onOwnerLogout={handleOwnerLogout}
            adsenseConfig={adsenseConfig}
            onOpenAdSenseSettings={() => setIsAdSenseModalOpen(true)}
            onJumpToKpr={handleJumpToKpr}
          />

          {/* Live Google Maps Photo Sync + Owner Real-Time Video & Photo Gallery */}
          <PhotoGallery
            livePlace={livePlace}
            mapsSyncStatus={mapsSyncStatus}
            onRefreshMapsSync={handleRefreshMapsSync}
            cloudMedia={cloudMedia}
            currentUser={currentUser}
            isOwner={isOwner}
          />

          {/* Resident Testimonials & Real House Units Showcase */}
          <TestimonialSection onOpenBooking={() => handleOpenBooking()} />

          {/* Strategic Location & Live Google Maps Platform Interactive Map */}
          <LocationConnectivity
            hasMapsApiKey={hasMapsApiKey}
            mapsQuotaExceeded={mapsQuotaExceeded}
            locationSettings={locationSettings}
            livePlace={livePlace}
            mapsSyncStatus={mapsSyncStatus}
            onRefreshMapsSync={handleRefreshMapsSync}
            currentUser={currentUser}
            isOwner={isOwner}
          />

          {/* Developer Legal Guarantee: PT. Baraya Cikal Abadi & DPUPR + 6 Partner Bank Logos */}
          <DeveloperHeritage />

          {/* Google AdSense Bottom Banner Slot */}
          <AdSenseSlot
            position="bottom"
            config={adsenseConfig}
            isOwner={isOwner}
            onOpenSettings={() => setIsAdSenseModalOpen(true)}
          />
        </main>

        {/* Editorial Footer */}
        <Footer
          onOpenBooking={() => handleOpenBooking()}
          onOpenPdfViewer={handleOpenSitePlan}
          isOwner={isOwner}
          onOpenOwnerPanel={handleOpenOwnerPanel}
        />

        {/* Floating Instant WhatsApp Button */}
        <FloatingWhatsApp />

        {/* Modals */}
        <FloorPlanModal
          unit={selectedUnitForDetail}
          onClose={() => setSelectedUnitForDetail(null)}
          onSelectForKpr={handleSelectForKpr}
          onSelectForBooking={(unit) => handleOpenBooking(unit)}
        />

        <BookingTourModal
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
          preselectedUnit={bookingUnit}
          preselectedLot={bookingLot}
        />

        {/* Official Site Plan DPUPR Modal */}
        <OfficialPdfModal
          isOpen={isSitePlanModalOpen}
          onClose={() => setIsSitePlanModalOpen(false)}
        />

        {/* Owner-Only Google AdSense Monetization Settings Modal */}
        {isOwner && (
          <AdSenseSettingsModal
            isOpen={isAdSenseModalOpen}
            onClose={() => setIsAdSenseModalOpen(false)}
            config={adsenseConfig}
            ownerEmail={OWNER_EMAIL}
            onSave={handleSaveAdSense}
          />
        )}
      </div>
    </div>
  );

  if (hasMapsApiKey) {
    return (
      <APIProvider apiKey={GOOGLE_MAPS_API_KEY} language="id" region="ID">
        {appTree}
      </APIProvider>
    );
  }

  return appTree;
}
