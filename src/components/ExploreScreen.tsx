import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  MapPin,
  Search,
  Home,
  Store,
  Sparkles,
  Landmark,
  Clock,
  Ticket,
  ArrowRight,
  Tag,
} from 'lucide-react';
import {
  CATEGORY_META,
  GYEONGSAN_CENTER,
  PLACES_DATA,
  REGIONS,
  type PlaceCategory,
  type PlaceItem,
  type RegionName,
} from '../data/gyeongsanData';

interface ExploreScreenProps {
  onSelectForPassIssue: (lodgingId: string) => void;
  onSelectForVoucherSpend: (partnerId: string) => void;
}

const createMarkerIcon = (category: PlaceCategory, isSelected: boolean) => {
  const color = CATEGORY_META[category].color;
  const size = isSelected ? 34 : 26;
  const ring = isSelected
    ? `box-shadow: 0 0 0 4px rgba(29, 86, 66, 0.28), 0 4px 10px rgba(0,0,0,0.3);`
    : `box-shadow: 0 2px 6px rgba(0,0,0,0.28);`;
  const symbol =
    category === 'lodging'
      ? '숙'
      : category === 'shop'
        ? '상'
        : category === 'experience'
          ? '체'
          : '명';

  return L.divIcon({
    className: 'custom-gyeongsan-marker',
    html: `<div style="
      width:${size}px;
      height:${size}px;
      border-radius:50%;
      background:${color};
      color:#ffffff;
      border:2.5px solid #ffffff;
      display:flex;
      align-items:center;
      justify-content:center;
      font-weight:800;
      font-size:${isSelected ? '13px' : '11px'};
      font-family:'Noto Sans KR', sans-serif;
      ${ring}
    ">${symbol}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
};

export const ExploreScreen: React.FC<ExploreScreenProps> = ({
  onSelectForPassIssue,
  onSelectForVoucherSpend,
}) => {
  const [selectedRegion, setSelectedRegion] = useState<'ALL' | RegionName>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | PlaceCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(PLACES_DATA[0].id);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const filteredPlaces = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PLACES_DATA.filter((place) => {
      if (selectedRegion !== 'ALL' && place.region !== selectedRegion) return false;
      if (selectedCategory !== 'ALL' && place.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        place.name.toLowerCase().includes(q) ||
        place.region.toLowerCase().includes(q) ||
        place.summary.toLowerCase().includes(q) ||
        place.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedRegion, selectedCategory, searchQuery]);

  const selectedPlace: PlaceItem | undefined = useMemo(
    () =>
      filteredPlaces.find((p) => p.id === selectedPlaceId) ??
      PLACES_DATA.find((p) => p.id === selectedPlaceId) ??
      filteredPlaces[0],
    [filteredPlaces, selectedPlaceId]
  );

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: GYEONGSAN_CENTER,
      zoom: 11,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Update markers whenever filteredPlaces or selectedPlaceId changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    filteredPlaces.forEach((place) => {
      const isSelected = selectedPlace?.id === place.id;
      const marker = L.marker([place.lat, place.lng], {
        icon: createMarkerIcon(place.category, isSelected),
        zIndexOffset: isSelected ? 500 : 0,
      });

      marker.bindPopup(
        `<div style="font-family:'Noto Sans KR',sans-serif; min-width:190px;">
          <div style="font-size:11px;font-weight:700;color:${CATEGORY_META[place.category].color};margin-bottom:2px;">
            ${CATEGORY_META[place.category].label} · ${place.region}
          </div>
          <div style="font-size:13px;font-weight:700;color:#1a2420;margin-bottom:4px;">${place.name}</div>
          <div style="font-size:11px;color:#4a5952;line-height:1.4;">${place.summary}</div>
        </div>`
      );

      marker.on('click', () => {
        setSelectedPlaceId(place.id);
      });

      marker.addTo(layer);
      if (isSelected) {
        marker.openPopup();
      }
    });
  }, [filteredPlaces, selectedPlace]);

  // Smooth pan when selectedPlace changes
  const handleSelectPlace = (place: PlaceItem) => {
    setSelectedPlaceId(place.id);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([place.lat, place.lng], 13, { duration: 0.6 });
    }
  };

  const counts = useMemo(
    () => ({
      all: PLACES_DATA.length,
      lodging: PLACES_DATA.filter((p) => p.category === 'lodging').length,
      shop: PLACES_DATA.filter((p) => p.category === 'shop').length,
      experience: PLACES_DATA.filter((p) => p.category === 'experience').length,
      landmark: PLACES_DATA.filter((p) => p.category === 'landmark').length,
    }),
    []
  );

  return (
    <section aria-label="경산 머뭄패스 지도 및 목록 탐색">
      <div className="screen-intro">
        <div>
          <h1>경산 빈집숙박 · 로컬상점 · 체험 지도</h1>
          <p>
            자인면·와촌면·남산면·하양읍·압량읍 빈집 공유숙박과 로컬 가맹점, 갓바위·반곡지·삼성현·자인단오제를 한눈에 탐색하세요.
          </p>
        </div>
        <span className="badge badge-sample">표시 항목 {filteredPlaces.length}곳 · 공모전 시연 샘플 포함</span>
      </div>

      {/* Filter Bar */}
      <div className="card filter-bar">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            id="explore-search-input"
            type="text"
            placeholder="숙소, 상점, 체험, 명소 검색 (예: 반곡지, 대추, 갓바위, 자인단오제)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="chip-group" role="group" aria-label="카테고리 필터">
          <button
            type="button"
            className={`chip ${selectedCategory === 'ALL' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('ALL')}
          >
            전체 ({counts.all})
          </button>
          <button
            type="button"
            className={`chip ${selectedCategory === 'lodging' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('lodging')}
          >
            <Home size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />
            빈집숙박 ({counts.lodging})
          </button>
          <button
            type="button"
            className={`chip ${selectedCategory === 'shop' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('shop')}
          >
            <Store size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />
            로컬상점 ({counts.shop})
          </button>
          <button
            type="button"
            className={`chip ${selectedCategory === 'experience' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('experience')}
          >
            <Sparkles size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />
            지역체험 ({counts.experience})
          </button>
          <button
            type="button"
            className={`chip ${selectedCategory === 'landmark' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('landmark')}
          >
            <Landmark size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />
            대표명소 ({counts.landmark})
          </button>
        </div>

        <div className="chip-group" role="group" aria-label="읍면 지역 필터">
          <button
            type="button"
            className={`chip ${selectedRegion === 'ALL' ? 'active' : ''}`}
            onClick={() => setSelectedRegion('ALL')}
          >
            경산 전체
          </button>
          {REGIONS.map((region) => (
            <button
              key={region}
              type="button"
              className={`chip ${selectedRegion === region ? 'active' : ''}`}
              onClick={() => setSelectedRegion(region)}
            >
              {region}
            </button>
          ))}
        </div>
      </div>

      {/* Map + List Grid */}
      <div className="explore-grid">
        <div className="map-panel">
          <div className="card" style={{ overflow: 'hidden' }}>
            <div ref={mapContainerRef} className="map-container" aria-label="경산시 인터랙티브 지도" />
            <div className="map-legend">
              <div className="legend-items">
                <span>
                  <span className="legend-dot" style={{ background: CATEGORY_META.lodging.color }} />
                  빈집숙박(숙)
                </span>
                <span>
                  <span className="legend-dot" style={{ background: CATEGORY_META.shop.color }} />
                  로컬상점(상)
                </span>
                <span>
                  <span className="legend-dot" style={{ background: CATEGORY_META.experience.color }} />
                  지역체험(체)
                </span>
                <span>
                  <span className="legend-dot" style={{ background: CATEGORY_META.landmark.color }} />
                  대표명소(명)
                </span>
              </div>
              <span>OpenStreetMap · 경산시 읍·면 권역</span>
            </div>
          </div>

          {selectedPlace && (
            <div className="place-detail-drawer">
              <div className="place-card-top">
                <div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                    <span className={`badge ${CATEGORY_META[selectedPlace.category].badgeClass}`}>
                      {CATEGORY_META[selectedPlace.category].label}
                    </span>
                    <span className="badge badge-sample">{selectedPlace.region}</span>
                    <span className="badge badge-sample">
                      {selectedPlace.isSampleData ? '시연용 샘플 데이터' : '경산 실제 명소'}
                    </span>
                  </div>
                  <h2 style={{ fontSize: '1.18rem', fontWeight: 800 }}>{selectedPlace.name}</h2>
                </div>
                {selectedPlace.occupancyRate !== undefined && (
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>샘플 가동률</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--brand-primary)' }}>
                      {selectedPlace.occupancyRate}%
                    </div>
                  </div>
                )}
              </div>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
                {selectedPlace.description}
              </p>

              <div className="place-meta" style={{ marginBottom: 12 }}>
                <span>
                  <MapPin size={13} style={{ verticalAlign: '-2px', marginRight: 3 }} />
                  {selectedPlace.address}
                </span>
                <span>
                  <Clock size={13} style={{ verticalAlign: '-2px', marginRight: 3 }} />
                  {selectedPlace.operatingHours}
                </span>
                <span>
                  <Tag size={13} style={{ verticalAlign: '-2px', marginRight: 3 }} />
                  {selectedPlace.priceRange}
                </span>
              </div>

              <div className="place-benefit" style={{ marginBottom: 14 }}>
                <Ticket size={15} />
                <span>{selectedPlace.highlightBenefit}</span>
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {selectedPlace.category === 'lodging' && (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onSelectForPassIssue(selectedPlace.id)}
                  >
                    이 숙소로 데모 머뭄패스 발급
                    <ArrowRight size={15} />
                  </button>
                )}
                {selectedPlace.voucherEligible && (
                  <button
                    type="button"
                    className="btn btn-accent"
                    onClick={() => onSelectForVoucherSpend(selectedPlace.id)}
                  >
                    이 가맹점에서 QR 바우처 사용 시연
                    <ArrowRight size={15} />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Place Cards List */}
        <div className="place-list" aria-label="장소 목록">
          {filteredPlaces.length === 0 ? (
            <div className="card" style={{ padding: 32, textAlign: 'center', color: 'var(--text-muted)' }}>
              검색 조건에 맞는 경산 장소가 없습니다. 필터를 초기화해 주세요.
            </div>
          ) : (
            filteredPlaces.map((place) => {
              const isSelected = selectedPlace?.id === place.id;
              return (
                <article
                  key={place.id}
                  className={`card place-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleSelectPlace(place)}
                >
                  <div className="place-card-top">
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <span className={`badge ${CATEGORY_META[place.category].badgeClass}`}>
                        {CATEGORY_META[place.category].shortLabel}
                      </span>
                      <span className="badge badge-sample">{place.region}</span>
                      {place.isSampleData && <span className="badge badge-sample">샘플</span>}
                    </div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                      {place.priceRange}
                    </span>
                  </div>

                  <h3 className="place-card-title">{place.name}</h3>
                  <p className="place-summary">{place.summary}</p>

                  <div className="place-benefit">
                    <Ticket size={14} style={{ flexShrink: 0 }} />
                    <span>{place.highlightBenefit}</span>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
