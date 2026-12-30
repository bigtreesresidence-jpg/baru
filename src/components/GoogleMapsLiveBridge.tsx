import React, { useEffect, useRef } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import {
  LiveGooglePlaceData,
  LiveGoogleMapsPhoto,
  LocationSyncSettings,
} from '../services/googleMapsSync';
import { MAPS_URL } from '../data/residenceData';

interface GoogleMapsPlaceFetcherProps {
  settings: LocationSyncSettings;
  refreshToken: number;
  onPlaceUpdate: (data: LiveGooglePlaceData | null) => void;
  onSyncStatusChange: (status: 'idle' | 'loading' | 'synced' | 'error', errorText?: string) => void;
}

const DEFAULT_FALLBACK_COORDS = { lat: -7.0388362, lng: 107.5500728 };

function isQuotaError(err: unknown): boolean {
  const text = err instanceof Error ? `${err.name} ${err.message}` : String(err);
  return (
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('Quota') ||
    text.includes('429')
  );
}

/**
 * Headless component inside <APIProvider> that fetches live Place Details & Photos
 * directly from Google Maps Platform Places API (New) — zero caching of Google content
 * in Firestore/localStorage per Google Maps Platform Terms of Service.
 */
export const GoogleMapsPlaceFetcher: React.FC<GoogleMapsPlaceFetcherProps> = ({
  settings,
  refreshToken,
  onPlaceUpdate,
  onSyncStatusChange,
}) => {
  const placesLibrary = useMapsLibrary('places');

  const onPlaceUpdateRef = useRef(onPlaceUpdate);
  const onSyncStatusRef = useRef(onSyncStatusChange);
  onPlaceUpdateRef.current = onPlaceUpdate;
  onSyncStatusRef.current = onSyncStatusChange;

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);

  const placeId = settings.placeId.trim();
  const searchQuery = settings.searchQuery.trim() || 'Big trees residence Soreang Bandung';
  const fallbackMapsUrl = settings.mapsUrl.trim() || MAPS_URL;

  useEffect(() => {
    if (!placesLibrary) return;

    const requestKey = `${placeId}|${searchQuery}|${refreshToken}`;
    if (lastFetchedKeyRef.current === requestKey) return;
    if (inFlightRef.current && inFlightRef.current.key === requestKey) return;

    let cancelled = false;
    onSyncStatusRef.current('loading');

    const runFetch = async () => {
      try {
        let resolvedPlace: google.maps.places.Place | null = null;

        if (placeId) {
          const place = new placesLibrary.Place({ id: placeId });
          await place.fetchFields({
            fields: [
              'id',
              'displayName',
              'formattedAddress',
              'location',
              'googleMapsURI',
              'rating',
              'userRatingCount',
              'photos',
            ],
          });
          resolvedPlace = place;
        } else {
          const { places } = await placesLibrary.Place.searchByText({
            textQuery: searchQuery,
            fields: [
              'id',
              'displayName',
              'formattedAddress',
              'location',
              'googleMapsURI',
              'rating',
              'userRatingCount',
              'photos',
            ],
            locationBias: {
              center: DEFAULT_FALLBACK_COORDS,
              radius: 1500,
            },
            maxResultCount: 1,
          });
          resolvedPlace = places?.[0] ?? null;
        }

        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;

        if (!resolvedPlace) {
          onPlaceUpdateRef.current(null);
          onSyncStatusRef.current('idle');
          return;
        }

        const lat =
          typeof resolvedPlace.location?.lat === 'function'
            ? resolvedPlace.location.lat()
            : DEFAULT_FALLBACK_COORDS.lat;
        const lng =
          typeof resolvedPlace.location?.lng === 'function'
            ? resolvedPlace.location.lng()
            : DEFAULT_FALLBACK_COORDS.lng;

        const rawPhotos = Array.isArray(resolvedPlace.photos) ? resolvedPlace.photos : [];
        const livePhotos: LiveGoogleMapsPhoto[] = rawPhotos.slice(0, 10).map((photo, index) => {
          const firstAttribution = photo.authorAttributions?.[0];
          return {
            id: `gmaps-photo-${resolvedPlace?.id || 'place'}-${index}`,
            uri: photo.getURI({ maxWidth: 1200 }),
            widthPx: photo.widthPx,
            heightPx: photo.heightPx,
            googleMapsURI: photo.googleMapsURI || resolvedPlace?.googleMapsURI || fallbackMapsUrl,
            authorName: firstAttribution?.displayName || undefined,
            authorUri: firstAttribution?.uri || undefined,
          };
        });

        onPlaceUpdateRef.current({
          placeId: resolvedPlace.id || placeId,
          displayName: resolvedPlace.displayName || 'The Big Trees Residence',
          formattedAddress:
            resolvedPlace.formattedAddress ||
            'Jl. Raya Soreang - Banjaran, Desa Ciluncat, Kec. Cangkuang, Kab. Bandung',
          location: { lat, lng },
          googleMapsURI: resolvedPlace.googleMapsURI || fallbackMapsUrl,
          rating: typeof resolvedPlace.rating === 'number' ? resolvedPlace.rating : undefined,
          userRatingCount:
            typeof resolvedPlace.userRatingCount === 'number'
              ? resolvedPlace.userRatingCount
              : undefined,
          photos: livePhotos,
        });
        onSyncStatusRef.current('synced');
      } catch (err) {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onSyncStatusRef.current(
          'error',
          err instanceof Error ? err.message : 'Gagal menyinkronkan data Google Maps.'
        );
      } finally {
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
      }
    };

    const promise = runFetch();
    inFlightRef.current = { key: requestKey, promise };

    return () => {
      cancelled = true;
    };
  }, [placesLibrary, placeId, searchQuery, fallbackMapsUrl, refreshToken]);

  return null;
};

interface PlaceAutocompletePickerProps {
  onSelectPlace: (selection: {
    placeId: string;
    displayName: string;
    formattedAddress: string;
    googleMapsURI: string;
  }) => void;
}

/**
 * Imperatively mounts Google Maps Platform's modern <gmp-place-autocomplete> Web Component
 * via useRef + useEffect (avoiding React JSX attribute stringification trap).
 */
export const PlaceAutocompletePicker: React.FC<PlaceAutocompletePickerProps> = ({
  onSelectPlace,
}) => {
  const placesLibrary = useMapsLibrary('places');
  const containerRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelectPlace);
  onSelectRef.current = onSelectPlace;

  useEffect(() => {
    if (!placesLibrary || !containerRef.current) return;

    const container = containerRef.current;
    container.innerHTML = '';

    const autocomplete = new placesLibrary.PlaceAutocompleteElement({
      includedRegionCodes: ['id'],
    });
    autocomplete.style.width = '100%';
    container.appendChild(autocomplete);

    const handleSelect = (event: Event) => {
      const selectEvent = event as unknown as {
        placePrediction?: { toPlace: () => google.maps.places.Place };
      };
      const place = selectEvent.placePrediction?.toPlace();
      if (!place) return;

      void place
        .fetchFields({
          fields: ['id', 'displayName', 'formattedAddress', 'googleMapsURI'],
        })
        .then(() => {
          onSelectRef.current({
            placeId: place.id || '',
            displayName: place.displayName || '',
            formattedAddress: place.formattedAddress || '',
            googleMapsURI: place.googleMapsURI || '',
          });
        })
        .catch((err: unknown) => {
          if (isQuotaError(err)) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
          console.error('PlaceAutocomplete fetchFields failed:', err);
        });
    };

    autocomplete.addEventListener('gmp-select', handleSelect);

    return () => {
      autocomplete.removeEventListener('gmp-select', handleSelect);
      container.innerHTML = '';
    };
  }, [placesLibrary]);

  return (
    <div
      ref={containerRef}
      className="w-full min-h-[44px] border border-slate-300 bg-white rounded-xs overflow-hidden"
    />
  );
};
