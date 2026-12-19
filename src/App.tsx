import { useEffect, useState } from 'react';
import { Map, QrCode, TableProperties, Check, X, Info } from 'lucide-react';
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
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [showIntroModal, setShowIntroModal] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem('gs_staylink_intro_seen') !== '1';
    } catch {
      return true;
    }
  });

  const closeIntroModal = () => {
    setShowIntroModal(false);
    try {
      window.sessionStorage.setItem('gs_staylink_intro_seen', '1');
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    if (!showIntroModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeIntroModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIntroModal]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [activeTab]);

  const activePass = passes.find((p) => p.id === activePassId) ?? passes[0];

  const showStatus = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? null : prev));
    }, 3400);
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
      placeName: `${lodging.name} (${nights}박 발급)`,
      category: 'lodging',
      region: lodging.region,
      amount: grant,
      timestamp,
      type: 'ISSUE',
    };

    setPasses((prev) => [newPass, ...prev]);
    setActivePassId(newPass.id);
    setTransactions((prev) => [newTx, ...prev]);
    showStatus(`${holderName} 머뭄패스(${code} · ${grant.toLocaleString()}원) 발급 완료`);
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
    showStatus(`${partner.name} ${amount.toLocaleString()}원 QR 바우처 차감 완료`);
  };

  const handleCollectStamp = (passId: string, landmarkName: string) => {
    const pass = passes.find((p) => p.id === passId);
    if (!pass || pass.stamps.includes(landmarkName)) return;

    const landmark = PLACES_DATA.find((p) => p.name === landmarkName);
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
      placeId: landmark?.id ?? `stamp-${Date.now()}`,
      placeName: `${landmarkName} 스탬프 보너스`,
      category: 'landmark',
      region: landmark?.region ?? pass.region,
      amount: bonus,
      timestamp,
      type: 'STAMP',
    };

    setTransactions((prev) => [newTx, ...prev]);
    showStatus(`${landmarkName} 스탬프 인증 완료 (+2,000원 가산)`);
  };

  return (
    <div className="app-shell">
      {/* Official Municipal Notice Strip */}
      <div className="notice-strip">
        <div className="notice-strip-inner">
          <span>
            경산 머뭄잇다 시연 프로토타입 · 숙소·가맹점·통계는 시연용 샘플 데이터이며 4대 명소는 실제 경산 관광지입니다.
          </span>
        </div>
      </div>

      {/* Printed Municipal Masthead */}
      <header className="app-header">
        <div className="header-inner">
          <div className="brand-lockup">
            <div className="brand-seal" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
                {/* 한옥 곡선 처마 */}
                <path
                  d="M3.5 13.8C9.2 12 12.8 9 16 5.6C19.2 9 22.8 12 28.5 13.8"
                  stroke="#ffffff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* 기둥 처마선 */}
                <path
                  d="M7.5 13.2V15.4M24.5 13.2V15.4"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                {/* 숙소-상권 연결 고리 (잇다) */}
                <rect
                  x="6.2"
                  y="17.5"
                  width="11.4"
                  height="7.4"
                  rx="3.7"
                  stroke="#ffffff"
                  strokeWidth="2.2"
                />
                <rect
                  x="14.4"
                  y="17.5"
                  width="11.4"
                  height="7.4"
                  rx="3.7"
                  stroke="#f2c48d"
                  strokeWidth="2.2"
                />
              </svg>
            </div>
            <div>
              <div className="brand-title">경산 머뭄패스</div>
            </div>
          </div>

          <nav className="nav-tabs" aria-label="주요 화면 전환">
            <button
              id="nav-tab-explore"
              type="button"
              className={`nav-tab ${activeTab === 'explore' ? 'active' : ''}`}
              onClick={() => setActiveTab('explore')}
            >
              <Map size={15} strokeWidth={1.75} />
              지도 · 거점 대장
            </button>
            <button
              id="nav-tab-pass"
              type="button"
              className={`nav-tab ${activeTab === 'pass' ? 'active' : ''}`}
              onClick={() => setActiveTab('pass')}
            >
              <QrCode size={15} strokeWidth={1.75} />
              머뭄패스 QR
            </button>
            <button
              id="nav-tab-admin"
              type="button"
              className={`nav-tab ${activeTab === 'admin' ? 'active' : ''}`}
              onClick={() => setActiveTab('admin')}
            >
              <TableProperties size={15} strokeWidth={1.75} />
              운영 대시보드
            </button>
          </nav>

          <div className="header-ledger">
            <button
              type="button"
              className="header-info-btn"
              onClick={() => setShowIntroModal(true)}
              title="연구계획서 시연 안내 보기"
            >
              <Info size={14} strokeWidth={2} />
              시연 안내
            </button>
            <button
              type="button"
              className="header-balance-btn num"
              onClick={() => setActiveTab('pass')}
              title="활성 머뭄패스 QR 화면으로 이동"
            >
              <span>바우처 잔액</span>
              <strong>{activePass.balance.toLocaleString()}원</strong>
            </button>
          </div>
        </div>
      </header>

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
            <strong>경산 머뭄잇다 (Stay-Link Pass)</strong> · 영남대학교 대학원 사회연대경제론 연구계획서 시제품
          </span>
          <span>경산시 5개 읍·면 빈집재생 공유숙박 · 지역 상권 연계 프로토타입</span>
        </div>
      </footer>

      {statusMessage && (
        <div className="status-banner" role="status" aria-live="polite">
          <Check size={15} strokeWidth={2.25} />
          <span>{statusMessage}</span>
        </div>
      )}

      {showIntroModal && (
        <div
          className="intro-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="intro-modal-title"
          onClick={closeIntroModal}
        >
          <div className="intro-modal" onClick={(e) => e.stopPropagation()}>
            <div className="intro-modal-head">
              <div>
                <div className="intro-modal-org">
                  영남대학교 대학원 사회연대경제론 · 기말과제 연구계획서 시제품
                </div>
                <h2 id="intro-modal-title" className="intro-modal-title">
                  경산 머뭄잇다 (Stay-Link Pass)
                </h2>
                <div className="intro-modal-team">비인구감소지역 농촌 빈집재생 공유숙박 거버넌스 및 지역순환 모형</div>
              </div>
              <button
                type="button"
                className="intro-close-btn"
                onClick={closeIntroModal}
                aria-label="안내창 닫기"
              >
                <X size={18} strokeWidth={2} />
              </button>
            </div>

            <div className="intro-modal-body">
              <p className="intro-modal-lead">
                경산시 5개 읍·면 빈집재생 공유숙박과 지역 상권·체험·4대 명소를 QR 바우처로 연계하는 시연 프로토타입입니다.
              </p>

              <ol className="intro-steps">
                <li>
                  <strong>지도 · 거점 대장</strong>
                  <span>5개 읍·면 빈집숙박, 로컬상점, 체험 프로그램과 실제 경산 4대 명소 탐색</span>
                </li>
                <li>
                  <strong>머뭄패스 QR</strong>
                  <span>1~3박 바우처(3·5·7만 원) 발급, 가맹점 QR 결제 차감 및 명소 스탬프 적립</span>
                </li>
                <li>
                  <strong>운영 대시보드</strong>
                  <span>시연 중 발급·결제한 내역이 지자체 소비 지표와 숙소 가동률에 실시간 연동</span>
                </li>
              </ol>

              <div className="intro-modal-note">
                경산 4대 대표 명소와 공식 링크는 실제 정보이며, 화면 내 개별 숙소·가맹점·바우처·매출 수치는 시연용 가상(샘플) 데이터입니다.
              </div>
            </div>

            <div className="intro-modal-foot">
              <button type="button" className="btn btn-primary" onClick={closeIntroModal}>
                시연 시작하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
