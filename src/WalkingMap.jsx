import React, {
  useEffect, useRef, useState
} from 'react';

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export default function WalkingMap({
  routePoints = [], onClose
}) {
  const container = useRef(null);
  const mapRef = useRef(null);
  const lineRef = useRef(null);
  const markerRef = useRef(null);
  const centered = useRef(false);
  const [follow, setFollow] = useState(true);
  const [tileError, setTileError] = useState(false);

  const points = routePoints
    .filter(p =>
      Number.isFinite(p.lat) &&
      Number.isFinite(p.lng) &&
      Math.abs(p.lat) <= 90 &&
      Math.abs(p.lng) <= 180
    )
    .map(p => [p.lat, p.lng]);

  const latest = points[points.length - 1];

  useEffect(() => {
    if (!container.current) return;

    const map = L.map(container.current, {
      zoomControl: true,
      attributionControl: true
    });

    map.setView([0,0], 2);
    mapRef.current = map;

    const tiles = L.tileLayer(
      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }
    ).addTo(map);

    tiles.on('tileerror', () =>
      setTileError(true)
    );

    tiles.on('tileload', () =>
      setTileError(false)
    );

    lineRef.current = L.polyline([], {
      color: '#e477a8',
      weight: 5,
      opacity: 0.95,
      lineCap: 'round',
      lineJoin: 'round'
    }).addTo(map);

    map.on('dragstart', () =>
      setFollow(false)
    );

    const resize = requestAnimationFrame(
      () => map.invalidateSize()
    );

    return () => {
      cancelAnimationFrame(resize);
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
      lineRef.current = null;
      centered.current = false;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;

    if (!map || !latest) return;

    lineRef.current?.setLatLngs(points);

    if (!markerRef.current) {
      markerRef.current = L.circleMarker(
        latest,
        {
          radius: 9,
          color: '#ffffff',
          weight: 3,
          fillColor: '#ed70a6',
          fillOpacity: 1
        }
      ).addTo(map);
    } else {
      markerRef.current.setLatLng(latest);
    }

    if (!centered.current) {
      map.setView(latest, 17);
      centered.current = true;
    } else if (follow) {
      map.panTo(latest, {
        animate: true,
        duration: 0.4
      });
    }
  }, [routePoints, follow]);

  function recenter() {
    if (latest && mapRef.current) {
      setFollow(true);
      mapRef.current.setView(latest, 17);
    }
  }

  return (
    <section className="mw-map-overlay">
      <style>{MAP_CSS}</style>

      <header className="mw-map-header">
        <button onClick={onClose}>‹ 戻る</button>
        <div>
          <strong>MKT WORLD</strong>
          <small>WALKING MAP</small>
        </div>
      </header>

      <div className="mw-map-area">
        <div ref={container}
          className="mw-map-leaflet"/>

        {!latest && (
          <div className="mw-map-message">
            GPS取得待機中…
          </div>
        )}

        {tileError && (
          <div className="mw-map-message">
            地図の通信を確認してください
          </div>
        )}

        <button
          className="mw-map-location"
          onClick={recenter}
          disabled={!latest}>
          ◎ 現在地
        </button>
      </div>

      <div className="mw-map-footer">
        <span>● ウォーキングルート</span>
        <small>
          地図を開いている間も
          歩行計測は継続します
        </small>
        <button onClick={onClose}>
          ウォーキング画面に戻る
        </button>
      </div>
    </section>
  );
}

const MAP_CSS = `
.mw-map-overlay{
  position:fixed;
  inset:0;
  z-index:3000;
  display:flex;
  flex-direction:column;
  padding:12px;
  gap:12px;
  background:linear-gradient(
    145deg,#fff8fb,#f6dce8
  );
  color:#98546f;
  box-sizing:border-box;
}

.mw-map-header{
  display:flex;
  align-items:center;
  gap:15px;
  padding:10px 0;
}

.mw-map-header>div{
  flex:1;
  text-align:center;
}

.mw-map-header strong{
  display:block;
  font:24px Georgia,serif;
}

.mw-map-header small{
  display:block;
  font-size:10px;
  letter-spacing:3px;
  margin-top:5px;
}

.mw-map-header button,
.mw-map-location{
  border:1px solid #dfb5c8;
  border-radius:22px;
  padding:10px 14px;
  background:#fff7fb;
  color:#98546f;
  font-size:13px;
}

.mw-map-area{
  position:relative;
  flex:1;
  min-height:0;
  overflow:hidden;
  border:1px solid #dfb5c8;
  border-radius:24px;
  background:#f8edf2;
}

.mw-map-leaflet{
  width:100%;
  height:100%;
  z-index:0;
}

.mw-map-location{
  position:absolute;
  right:12px;
  bottom:35px;
  z-index:1000;
  box-shadow:0 3px 12px #9a547633;
}

.mw-map-message{
  position:absolute;
  top:15px;
  left:50%;
  transform:translateX(-50%);
  z-index:1000;
  white-space:nowrap;
  padding:10px 15px;
  border-radius:20px;
  background:#fff7fb;
  font-size:12px;
}

.mw-map-footer{
  text-align:center;
  padding:8px 0
    max(8px,env(safe-area-inset-bottom));
}

.mw-map-footer span{
  color:#d46f9b;
  font-size:13px;
}

.mw-map-footer small{
  display:block;
  font-size:11px;
  margin:8px 0 14px;
}

.mw-map-footer button{
  width:100%;
  border:0;
  border-radius:25px;
  padding:14px;
  background:linear-gradient(
    100deg,#e57fa9,#cd759b
  );
  color:white;
  font-weight:bold;
}
`;
