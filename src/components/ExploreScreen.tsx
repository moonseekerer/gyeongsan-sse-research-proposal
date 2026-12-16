import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Search } from 'lucide-react';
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

const CategoryIcon: React.FC<{ category: PlaceCategory; size?: number }> = ({
  category,
  size = 15,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    dangerouslySetInnerHTML={{ __html: CATEGORY_META[category].iconPaths }}
  />
);

const createMarkerIcon = (category: PlaceCategory, isSelected: boolean) => {
  const color = CATEGORY_META[category].color;
  const size = isSelected ? 34 : 28;
  const svgSize = isSelected ? 19 : 16;
  const border = isSelected ? '2.5px solid #111613' : '2px solid #ffffff';
  const shadow = isSelected
    ? '0 3px 10px rgba(17,22,19,0.42), 0 0 0 2px #ffffff'
    : '0 2px 6px rgba(17,22,19,0.32)';

  return L.divIcon({
    className: 'custom-gyeongsan-marker',
    html: `<div style="
      width:${size}px;
      height:${size}px;
      border-radius:7px;
      background:${color};
      color:#ffffff;
      border:${border};
      box-shadow:${shadow};
      display:flex;
      align-items:center;
      justify-content:center;
    "><svg width="${svgSize}" height="${svgSize}" viewBox="0 0 24 24" fill="none">${CATEGORY_META[category].iconPaths}</svg></div>`,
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

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: GYEONGSAN_CENTER,
      zoom: 11,
      scrollWheelZoom: false,
      touchZoom: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    const allBounds = L.latLngBounds(PLACES_DATA.map((p) => [p.lat, p.lng] as [number, number]));
    map.fitBounds(allBounds, { padding: [36, 36] });

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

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
        `<div class="gs-map-popup">
          <div class="gs-map-popup-meta" style="color:${CATEGORY_META[place.category].color};">
            ${CATEGORY_META[place.category].shortLabel} · ${place.region}
          </div>
          <div class="gs-map-popup-title">${place.name}</div>
          <div class="gs-map-popup-summary">${place.summary}</div>
        </div>`,
        { minWidth: 220, maxWidth: 280 }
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

  const handleSelectPlace = (place: PlaceItem) => {
    setSelectedPlaceId(place.id);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([place.lat, place.lng], 14, { duration: 0.5 });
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
    <section aria-label="경산시 빈집숙박 및 가맹점 지도 탐색">
      <div className="doc-header">
        <div>
          <h1>경산시 빈집 공유숙박 · 가맹점 · 체험 거점</h1>
          <p>
            자인면·와촌면·남산면·하양읍·압량읍 연계 거점. 숙박 일수에 따라 1박 30,000원 · 2박 50,000원 · 3박 70,000원 바우처를 가맹점에서 사용할 수 있습니다.
          </p>
        </div>
        <div className="doc-meta-right num">
          <div>조회 결과 <strong>{filteredPlaces.length}개소</strong> / 전체 {counts.all}개소</div>
        </div>
      </div>

      {/* Compact 2-Row Filter Bar */}
      <div className="filter-ledger">
        <div className="filter-row filter-row-top">
          <div className="search-wrap">
            <Search size={15} strokeWidth={1.75} className="search-icon" />
            <input
              id="explore-search-input"
              type="text"
              aria-label="거점 검색"
              placeholder="숙소·가맹점·명소 검색 (예: 반곡지, 대추, 갓바위)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="seg-group" role="group" aria-label="카테고리 필터">
            <button
              type="button"
              className={`seg-btn num ${selectedCategory === 'ALL' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('ALL')}
            >
              전체 {counts.all}
            </button>
            <button
              type="button"
              className={`seg-btn num ${selectedCategory === 'lodging' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('lodging')}
            >
              빈집숙박 {counts.lodging}
            </button>
            <button
              type="button"
              className={`seg-btn num ${selectedCategory === 'shop' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('shop')}
            >
              로컬상점 {counts.shop}
            </button>
            <button
              type="button"
              className={`seg-btn num ${selectedCategory === 'experience' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('experience')}
            >
              지역체험 {counts.experience}
            </button>
            <button
              type="button"
              className={`seg-btn num ${selectedCategory === 'landmark' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('landmark')}
            >
              대표명소 {counts.landmark}
            </button>
          </div>
        </div>

        <div className="filter-row">
          <span className="filter-label">읍·면</span>
          <div className="seg-group" role="group" aria-label="읍면 권역 필터">
            <button
              type="button"
              className={`seg-btn ${selectedRegion === 'ALL' ? 'active' : ''}`}
              onClick={() => setSelectedRegion('ALL')}
            >
              경산 전체
            </button>
            {REGIONS.map((region) => (
              <button
                key={region}
                type="button"
                className={`seg-btn ${selectedRegion === region ? 'active' : ''}`}
                onClick={() => setSelectedRegion(region)}
              >
                {region}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Split Panel: Left Map + Spec Sheet | Right Directory Ledger */}
      <div className="explore-split">
        <div className="map-column">
          <div className="panel">
            <div className="panel-header">
              <span className="panel-title">경산시 읍·면 거점 위치도</span>
            </div>
            <div ref={mapContainerRef} className="map-container" aria-label="경산시 인터랙티브 지도" />
            <div className="map-legend-bar">
              <div className="legend-items">
                {(['lodging', 'shop', 'experience', 'landmark'] as PlaceCategory[]).map((cat) => (
                  <span key={cat} className="legend-item">
                    <span
                      className="legend-icon-badge"
                      style={{ backgroundColor: CATEGORY_META[cat].color }}
                    >
                      <CategoryIcon category={cat} size={12} />
                    </span>
                    {CATEGORY_META[cat].shortLabel}
                  </span>
                ))}
              </div>
              <span>OpenStreetMap · 경산시 권역</span>
            </div>
          </div>

          {selectedPlace && (
            <div className="panel">
              <div className="panel-header">
                <div>
                  <span className="panel-title">{selectedPlace.name}</span>
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span className={`tag ${CATEGORY_META[selectedPlace.category].tagClass}`}>
                    {CATEGORY_META[selectedPlace.category].label}
                  </span>
                  <span className="tag-sample">·</span>
                  <span className="tag tag-sample">{selectedPlace.region}</span>
                  <span className="tag-sample">·</span>
                  <span className="tag tag-sample">
                    {selectedPlace.isSampleData ? '시연용 샘플' : '실제 명소'}
                  </span>
                </div>
              </div>

              <table className="spec-table">
                <tbody>
                  <tr>
                    <th>개요</th>
                    <td>{selectedPlace.description}</td>
                  </tr>
                  <tr>
                    <th>소재지</th>
                    <td>{selectedPlace.address}</td>
                  </tr>
                  <tr>
                    <th>운영시간</th>
                    <td className="num">{selectedPlace.operatingHours}</td>
                  </tr>
                  <tr>
                    <th>이용요금</th>
                    <td className="num">{selectedPlace.priceRange}</td>
                  </tr>
                  <tr>
                    <th>패스 혜택</th>
                    <td style={{ fontWeight: 700, color: 'var(--brand-primary)' }}>
                      {selectedPlace.highlightBenefit}
                    </td>
                  </tr>
                  {selectedPlace.occupancyRate !== undefined && (
                    <tr>
                      <th>시연 가동률</th>
                      <td className="num">
                        <strong>{selectedPlace.occupancyRate}%</strong> (최대 {selectedPlace.maxGuests}인 · 연계 명소: {selectedPlace.linkedLandmark})
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              {(selectedPlace.category === 'lodging' ||
                selectedPlace.voucherEligible ||
                selectedPlace.officialUrl) && (
                <div
                  className="panel-body"
                  style={{ borderTop: '1px solid var(--rule-hairline)', display: 'flex', gap: 8, flexWrap: 'wrap' }}
                >
                  {selectedPlace.category === 'lodging' && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => onSelectForPassIssue(selectedPlace.id)}
                    >
                      이 숙소로 머뭄패스 발급
                    </button>
                  )}
                  {selectedPlace.voucherEligible && (
                    <button
                      type="button"
                      className="btn btn-accent"
                      onClick={() => onSelectForVoucherSpend(selectedPlace.id)}
                    >
                      이 가맹점에서 QR 바우처 결제
                    </button>
                  )}
                  {selectedPlace.officialUrl && (
                    <a
                      href={selectedPlace.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      style={{ textDecoration: 'none' }}
                    >
                      {selectedPlace.officialUrlLabel ?? '공식 홈페이지 바로가기 ↗'}
                    </a>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Directory Ledger */}
        <div className="panel">
          <div className="panel-header">
            <span className="panel-title">거점 목록 대장</span>
            <span className="panel-caption num">{filteredPlaces.length}건</span>
          </div>
          <div className="ledger-list-wrap" aria-label="경산 거점 목록">
            {filteredPlaces.length === 0 ? (
              <div className="panel-body" style={{ color: 'var(--ink-muted)' }}>
                검색 조건에 해당하는 거점이 없습니다. 필터를 초기화해 주세요.
              </div>
            ) : (
              filteredPlaces.map((place) => {
                const isSelected = selectedPlace?.id === place.id;
                const meta = CATEGORY_META[place.category];
                return (
                  <button
                    key={place.id}
                    type="button"
                    className={`ledger-row ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleSelectPlace(place)}
                  >
                    <span
                      className="ledger-marker-badge"
                      style={{ backgroundColor: meta.color }}
                      aria-hidden="true"
                    >
                      <CategoryIcon category={place.category} size={15} />
                    </span>
                    <div className="ledger-row-body">
                      <div className="ledger-row-head">
                        <span className="ledger-row-title">{place.name}</span>
                        <span className="ledger-row-price num">{place.priceRange}</span>
                      </div>
                      <div className="ledger-row-meta">
                        <span className={`tag ${meta.tagClass}`}>{place.region}</span>
                        <span>·</span>
                        <span>{place.summary}</span>
                      </div>
                      <div className="ledger-row-benefit">{place.highlightBenefit}</div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
