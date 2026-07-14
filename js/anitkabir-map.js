/**
 * Anıtkabir — 360° sanal tur ve Google Maps entegrasyonu
 * Harita sekmesi varsayılan olarak API anahtarı gerektirmeden iframe ile çalışır.
 * maps-config.js içine anahtar eklerseniz interaktif JS haritası devreye girer.
 */
(function () {
  'use strict';

  const ANITKABIR = { lat: 39.925111, lng: 32.836944 };
  const MAP_ZOOM = 17;
  const PANO_POV = { heading: 301, pitch: 8 };

  const DARK_MAP_STYLES = [
    { elementType: 'geometry', stylers: [{ color: '#0d0d0d' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#0d0d0d' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#8a8a8a' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1a1a1a' }] },
    { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#2a2a2a' }] },
    { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#222222' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#050505' }] },
    { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#111811' }] },
    { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#D4AF37' }] }
  ];

  let mapInitialized = false;
  let mapsApiRequested = false;

  function useJsMaps() {
    const embedWrap = document.getElementById('anitkabirEmbedWrap');
    const jsWrap = document.getElementById('anitkabirJsMapWrap');
    if (embedWrap) embedWrap.classList.add('d-none');
    if (jsWrap) jsWrap.classList.remove('d-none');
  }

  function initializeAnitkabirMap() {
    if (mapInitialized) return;

    const mapEl = document.getElementById('anitkabir-map');
    const panoEl = document.getElementById('anitkabir-pano');
    if (!mapEl || !panoEl || !window.google?.maps) return;

    useJsMaps();

    const map = new google.maps.Map(mapEl, {
      center: ANITKABIR,
      zoom: MAP_ZOOM,
      styles: DARK_MAP_STYLES,
      mapTypeControl: false,
      streetViewControl: true,
      fullscreenControl: true
    });

    const panorama = new google.maps.StreetViewPanorama(panoEl, {
      position: ANITKABIR,
      pov: PANO_POV,
      addressControl: true,
      linksControl: true,
      panControl: true,
      enableCloseButton: false,
      fullscreenControl: true
    });

    map.setStreetView(panorama);

    new google.maps.Marker({
      map,
      position: ANITKABIR,
      title: 'Anıtkabir',
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 10,
        fillColor: '#C8102E',
        fillOpacity: 1,
        strokeColor: '#D4AF37',
        strokeWeight: 2
      }
    });

    mapInitialized = true;
  }

  function loadGoogleMapsApi() {
    const key = (window.GOOGLE_MAPS_API_KEY || '').trim();
    if (!key || mapsApiRequested) return;

    mapsApiRequested = true;

    if (window.google?.maps) {
      initializeAnitkabirMap();
      return;
    }

    window.initializeAnitkabirMap = initializeAnitkabirMap;

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&callback=initializeAnitkabirMap`;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  }

  function initFullscreen() {
    const btn = document.getElementById('anitkabirFullscreenBtn');
    const frame = document.getElementById('anitkabirTourFrame');
    if (!btn || !frame) return;

    btn.addEventListener('click', () => {
      if (frame.requestFullscreen) {
        frame.requestFullscreen();
      } else if (frame.webkitRequestFullscreen) {
        frame.webkitRequestFullscreen();
      }
    });
  }

  function initMapTabLazyLoad() {
    const mapTab = document.getElementById('anitkabir-tab-map');
    if (!mapTab) return;

    mapTab.addEventListener('shown.bs.tab', () => {
      loadGoogleMapsApi();
    }, { once: true });
  }

  function init() {
    initFullscreen();
    initMapTabLazyLoad();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
