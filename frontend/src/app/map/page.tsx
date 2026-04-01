'use client';
import { useEffect, useState, useRef } from 'react';
import Navbar from '@/components/Navbar';
import { AuthProvider } from '@/contexts/AuthContext';
import { Navigation, AlertTriangle, Info, ChevronRight, Activity, RefreshCw, Zap } from 'lucide-react';

const GOOGLE_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';
const LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
const LEAFLET_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';

export default function MapPage() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [retry, setRetry] = useState(0);
  const [useFallback, setUseFallback] = useState(false);
  const [statusMsg, setStatusMsg] = useState('Initializing Google Grid...');

  const hasGoogleKey = GOOGLE_KEY && GOOGLE_KEY !== 'AIzaSyCpBbjxD2-69M5zZl_5JZOPpT2uaxQgRYI';

  useEffect(() => {
    if (!mapContainer.current) return;
    let isMounted = true;

    // Reset state on retry
    if (mapInstance.current) {
      mapInstance.current = null;
    }

    const initLeaflet = () => {
      if (!isMounted || !mapContainer.current) return;
      setStatusMsg('Switching to Emergency Satellite (OSM)...');
      const L = (window as any).L;

      try {
        const map = L.map(mapContainer.current, {
          zoomControl: false,
          attributionControl: false
        }).setView([17.3850, 78.4867], 13);

        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
          maxZoom: 19
        }).addTo(map);

        L.marker([17.3850, 78.4867]).addTo(map)
          .bindPopup('<b>Emergency Node Active</b><br/>Google Quota Limit Reached.')
          .openPopup();

        mapInstance.current = map;
        setIsLoading(false);
        setUseFallback(true);
      } catch (err) {
        console.error("Leaflet Fallback Failed:", err);
        setIsLoading(false);
      }
    };

    const loadLeafletAssets = () => {
      if (!document.getElementById('leaflet-css')) {
        const link = document.createElement('link');
        link.id = 'leaflet-css';
        link.rel = 'stylesheet';
        link.href = LEAFLET_CSS;
        document.head.appendChild(link);
      }
      if (!document.getElementById('leaflet-js')) {
        const script = document.createElement('script');
        script.id = 'leaflet-js';
        script.src = LEAFLET_JS;
        script.async = true;
        script.onload = initLeaflet;
        document.head.appendChild(script);
      } else {
        initLeaflet();
      }
    };

    const initGoogle = () => {
      if (!isMounted || !mapContainer.current) return;
      const google = (window as any).google;
      if (!google) {
        // If google object is missing after script load, it's a failure
        loadLeafletAssets();
        return;
      }

      try {
        const map = new google.maps.Map(mapContainer.current, {
          center: { lat: 17.3850, lng: 78.4867 },
          zoom: 12,
          disableDefaultUI: true,
          styles: [
            { elementType: 'geometry', stylers: [{ color: '#1a1f2e' }] },
            { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#2d3748' }] },
            { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0f172a' }] },
          ],
        });

        // Listen for Auth Failure (Quota/Demo limit)
        (window as any).gm_authFailure = () => {
          console.warn("Google Maps Auth Failure detected. Falling back...");
          if (isMounted) loadLeafletAssets();
        };

        const trafficLayer = new google.maps.TrafficLayer();
        trafficLayer.setMap(map);
        setIsLoading(false);
        setUseFallback(false);
      } catch (err) {
        console.error("Google maps error:", err);
        loadLeafletAssets();
      }
    };

    if (hasGoogleKey && !useFallback) {
      (window as any).initMap = initGoogle;
      const scriptId = 'google-maps-script';
      let script = document.getElementById(scriptId) as HTMLScriptElement;

      if (!script) {
        script = document.createElement('script');
        script.id = scriptId;
        script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_KEY}&libraries=visualization,places&callback=initMap`;
        script.async = true;
        script.defer = true;
        // Handle script load error (invalid key/blocked)
        script.onerror = () => loadLeafletAssets();
        document.head.appendChild(script);
      } else if ((window as any).google) {
        initGoogle();
      }

      // Safety timeout: If nothing loads in 5 seconds, use fallback
      const timer = setTimeout(() => {
        if (isLoading && isMounted) {
          console.warn("Google Maps timeout. Triggering fallback.");
          loadLeafletAssets();
        }
      }, 5000);

      return () => {
        clearTimeout(timer);
        isMounted = false;
      };
    } else {
      loadLeafletAssets();
    }

    return () => { isMounted = false; };
  }, [hasGoogleKey, retry]);

  return (
    <AuthProvider>
      <Navbar />
      <main className="h-screen w-full flex bg-dark pt-[70px] overflow-hidden">

        <aside className="w-[300px] h-full flex flex-col glass border-r border-white/5 relative z-20">
          <div className="p-6 space-y-6 flex-1 overflow-y-auto no-scrollbar pt-8">
            <div className="space-y-1">
              <h2 className="text-xl font-black text-white uppercase tracking-tight">Live Map</h2>
              <p className={`text-[9px] font-black uppercase tracking-widest ${useFallback ? 'text-amber-500' : 'text-cyan-400'}`}>
                {useFallback ? 'Emergency Protocol: OSM' : 'Google Intelligence Grid'}
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[9px] font-black tracking-widest text-slate-600 uppercase ml-1">Dispatch Point</label>
                <input
                  type="text"
                  placeholder="Enter location..."
                  className="w-full h-11 bg-white/5 border border-white/10 rounded-xl px-4 text-[11px] font-bold text-white focus:outline-none focus:border-cyan-500/50 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-black tracking-widest text-slate-600 uppercase ml-1">Target Node</label>
                <input
                  type="text"
                  placeholder="Enter destination..."
                  className="w-full h-11 bg-white/5 border border-white/10 rounded-xl px-4 text-[11px] font-bold text-white focus:outline-none focus:border-cyan-500/50 transition-all"
                />
              </div>

              <button className="w-full h-12 mt-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-black text-[9px] uppercase tracking-widest shadow-lg shadow-cyan-500/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-3">
                <Activity size={16} /> Update Protocol
              </button>
            </div>

            {useFallback && (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 space-y-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle size={14} />
                  <span className="text-[10px] font-black uppercase">Quota Warning</span>
                </div>
                <p className="text-[9px] font-bold leading-relaxed opacity-80 uppercase tracking-wider">
                  Google Maps quota exceeded. Switched to OpenStreetMap for uninterrupted service.
                </p>
              </div>
            )}
          </div>
        </aside>

        <section className="flex-1 relative bg-[#0b0e14]">
          <div ref={mapContainer} className="absolute inset-0 z-10" />

          <div className="absolute top-6 right-6 z-20 space-y-4">
            <div className="glass p-4 rounded-xl shadow-2xl border-white/10 min-w-[200px]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                  <Info size={16} className="text-cyan-400" />
                </div>
                <div className="text-[10px] font-black text-white uppercase tracking-widest">Network Flow</div>
              </div>
              <div className="space-y-2 text-[10px] font-black uppercase text-slate-400">
                <div className="flex items-center justify-between"><span>Status:</span> <span className={useFallback ? 'text-amber-500' : 'text-emerald-500'}>{useFallback ? 'Fallback' : 'Operational'}</span></div>
              </div>
            </div>
          </div>

          {isLoading && (
            <div className="absolute inset-0 z-[60] bg-dark flex flex-col items-center justify-center gap-6">
              <div className="w-10 h-10 border-2 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin" />
              <div className="text-[9px] uppercase font-black tracking-[0.5em] text-cyan-500 animate-pulse">{statusMsg}</div>
            </div>
          )}

          <div className="absolute bottom-6 right-6 z-20">
            <button
              onClick={() => setRetry(r => r + 1)}
              className="h-11 px-6 rounded-xl glass border-white/10 text-white font-black text-[9px] uppercase tracking-widest hover:bg-white/5 transition-all flex items-center gap-3"
            >
              <RefreshCw size={14} /> Reset Bridge
            </button>
          </div>
        </section>
      </main>

      <style jsx global>{`
        .leaflet-container { background: #0b0e14 !important; }
        .leaflet-popup-content-wrapper { background: #1a1f2e !important; color: white !important; border-radius: 12px !important; }
        .leaflet-popup-tip { background: #1a1f2e !important; }
      `}</style>
    </AuthProvider>
  );
}
