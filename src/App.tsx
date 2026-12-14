import { useState } from 'react';
import { Map, QrCode, BarChart3, Compass, Wallet, CheckCircle } from 'lucide-react';
import { ExploreScreen } from './components/ExploreScreen';
import { PassQrScreen } from './components/PassQrScreen';
import { AdminDashboardScreen } from './components/AdminDashboardScreen';
import {
  INITIAL_PASSES,
  INITIAL_TRANSACTIONS,
  PLACES_DATA,
  type PassTransaction,
  type StayPass,
} from './data/gyeongsanData';

type ScreenTab = 'explore' | 'pass' | 'admin';

const formatNow = () => {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(
    now.getHours()
  )}:${pad(now.getMinutes())}`;
};

export function App() {
  const [activeTab, setActiveTab] = useState<ScreenTab>('explore');
  const [passes, setPasses] = useState<StayPass[]>(INITIAL_PASSES);
  const [activePassId, setActivePassId] = useState<string>(INITIAL_PASSES[0].id);
  const [transactions, setTransactions] = useState<PassTransaction[]>(INITIAL_TRANSACTIONS);
  const [preselectedLodgingId, setPreselectedLodgingId] = useState<string | undefined>();
  const [preselectedPartnerId, setPreselectedPartnerId] = useState<string | undefined>();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const activePass = passes.find((p) => p.id === activePassId) ?? passes[0];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const handleSelectForPassIssue = (lodgingId: string) => {
    setPreselectedLodgingId(lodgingId);
    setActiveTab('pass');
  };

  const handleSelectForVoucherSpend = (partnerId: string) => {
    setPreselectedPartnerId(partnerId);
    setActiveTab('pass');
  };

  const handleIssuePass = (holderName: string, lodgingId: string, nights: number) => {
    const lodging = PLACES_DATA.find((p) => p.id === lodgingId);
    if (!lodging) return;

    const grant = nights === 1 ? 30000 : nights === 2 ? 50000 : 70000;
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const code = `GS-STAY-2026-${randomSuffix}`;
    const today = new Date();
    const checkOutDate = new Date(today.getTime() + nights * 24 * 60 * 60 * 1000);
    const isoDate = (d: Date) => d.toISOString().slice(0, 10);
    const timestamp = formatNow();

    const newPass: StayPass = {
      id: `pass-${Date.now()}`,
      code,
      holderName,
      stayPlaceId: lodging.id,
      stayPlaceName: lodging.name,
      region: lodging.region,
      checkIn: isoDate(today),
      checkOut: isoDate(checkOutDate),
      nights,
      initialBalance: grant,
      balance: grant,
      status: 'ACTIVE',
      issuedAt: timestamp,
      stamps: [],
    };

    const newTx: PassTransaction = {
      id: `tx-${Date.now()}`,
      passCode: code,
      placeId: lodging.id,
      placeName: `${lodging.name} (${nights}박 패스 발급)`,
      category: 'lodging',
      region: lodging.region,
      amount: grant,
      timestamp,
      type: 'ISSUE',
    };

    setPasses((prev) => [newPass, ...prev]);
    setActivePassId(newPass.id);
    setTransactions((prev) => [newTx, ...prev]);
    showToast(`${holderName}님의 경산 머뭄패스(${grant.toLocaleString()}원)가 발급되었습니다.`);
  };

  const handleSpendVoucher = (passId: string, partnerId: string, amount: number) => {
    const pass = passes.find((p) => p.id === passId);
    const partner = PLACES_DATA.find((p) => p.id === partnerId);
    if (!pass || !partner || amount <= 0 || pass.balance < amount) return;

    const timestamp = formatNow();
    setPasses((prev) =>
      prev.map((p) => (p.id === passId ? { ...p, balance: p.balance - amount } : p))
    );

    const newTx: PassTransaction = {
      id: `tx-${Date.now()}`,
      passCode: pass.code,
      placeId: partner.id,
      placeName: partner.name,
      category: partner.category,
      region: partner.region,
      amount,
      timestamp,
      type: 'SPEND',
    };

    setTransactions((prev) => [newTx, ...prev]);
    showToast(`${partner.name}에서 ${amount.toLocaleString()}원 QR 바우처 결제가 완료되었습니다.`);
  };

  const handleCollectStamp = (passId: string, landmarkName: string) => {
    const pass = passes.find((p) => p.id === passId);
    if (!pass || pass.stamps.includes(landmarkName)) return;

    const bonus = 2000;
    const timestamp = formatNow();
    setPasses((prev) =>
      prev.map((p) =>
        p.id === passId
          ? { ...p, balance: p.balance + bonus, stamps: [...p.stamps, landmarkName] }
          : p
      )
    );

    const newTx: PassTransaction = {
      id: `tx-${Date.now()}`,
      passCode: pass.code,
      placeId: `stamp-${Date.now()}`,
      placeName: `${landmarkName} 스탬프 보너스 적립`,
      category: 'landmark',
      region: pass.region,
      amount: bonus,
      timestamp,
      type: 'ISSUE',
    };

    setTransactions((prev) => [newTx, ...prev]);
    showToast(`${landmarkName} 스탬프 인증 완료! 보너스 바우처 +2,000원이 적립되었습니다.`);
  };

  return (
    <div className="app-shell">
      {/* Contest Demo Ribbon */}
      <div className="demo-ribbon">
        <span className="demo-ribbon-tag">제3회 공유숙박 지역관광 공모전 시연 MVP</span>
        <span>
          경산시 읍·면 빈집 공유숙박 연계 체류형 관광 패스 · 숙소/상점/체험/통계는 시연용 샘플 데이터입니다
        </span>
      </div>

      {/* Sticky Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="brand-lockup">
            <div className="brand-mark" aria-hidden="true">
              <Compass size={22} />
            </div>
            <div>
              <div className="brand-title">경산 머뭄패스</div>
              <div className="brand-sub">Gyeongsan Stay-Link Pass</div>
            </div>
          </div>

          <nav className="nav-tabs" aria-label="주요 화면 전환">
            <button
              id="nav-tab-explore"
              type="button"
              className={`nav-tab ${activeTab === 'explore' ? 'active' : ''}`}
              onClick={() => setActiveTab('explore')}
            >
              <Map size={16} />
              지도 · 탐색
            </button>
            <button
              id="nav-tab-pass"
              type="button"
              className={`nav-tab ${activeTab === 'pass' ? 'active' : ''}`}
              onClick={() => setActiveTab('pass')}
            >
              <QrCode size={16} />
              머뭄패스 QR
            </button>
            <button
              id="nav-tab-admin"
              type="button"
              className={`nav-tab ${activeTab === 'admin' ? 'active' : ''}`}
              onClick={() => setActiveTab('admin')}
            >
              <BarChart3 size={16} />
              운영 대시보드
            </button>
          </nav>

          <button
            type="button"
            className="header-balance-pill"
            onClick={() => setActiveTab('pass')}
            title="내 머뭄패스 QR 열기"
          >
            <Wallet size={15} />
            <span>바우처 잔액 {activePass.balance.toLocaleString()}원</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {activeTab === 'explore' && (
          <ExploreScreen
            onSelectForPassIssue={handleSelectForPassIssue}
            onSelectForVoucherSpend={handleSelectForVoucherSpend}
          />
        )}
        {activeTab === 'pass' && (
          <PassQrScreen
            passes={passes}
            activePassId={activePass.id}
            onSelectPass={setActivePassId}
            transactions={transactions}
            preselectedLodgingId={preselectedLodgingId}
            preselectedPartnerId={preselectedPartnerId}
            onIssuePass={handleIssuePass}
            onSpendVoucher={handleSpendVoucher}
            onCollectStamp={handleCollectStamp}
          />
        )}
        {activeTab === 'admin' && (
          <AdminDashboardScreen passes={passes} transactions={transactions} />
        )}
      </main>

      <footer className="app-footer">
        <div className="footer-inner">
          <span>
            <strong>경산 머뭄패스 (Gyeongsan Stay-Link Pass)</strong> — 제3회 공유숙박을 활용한 지역관광 활성화 방안 공모전 프로토타입
          </span>
          <span>
            Open-source dependencies: React (MIT), Vite (MIT), Leaflet (BSD-2-Clause), qrcode.react (ISC/MIT), Recharts (MIT), Lucide (ISC)
          </span>
        </div>
      </footer>

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle size={17} color="#7de0b7" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
