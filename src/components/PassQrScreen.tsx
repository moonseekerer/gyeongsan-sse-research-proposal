import React, { useMemo, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  QrCode,
  Wallet,
  PlusCircle,
  CheckCircle2,
  Sparkles,
  Receipt,
  Calendar,
  MapPin,
} from 'lucide-react';
import {
  PLACES_DATA,
  type PassTransaction,
  type StayPass,
} from '../data/gyeongsanData';

interface PassQrScreenProps {
  passes: StayPass[];
  activePassId: string;
  onSelectPass: (passId: string) => void;
  transactions: PassTransaction[];
  preselectedLodgingId?: string;
  preselectedPartnerId?: string;
  onIssuePass: (holderName: string, lodgingId: string, nights: number) => void;
  onSpendVoucher: (passId: string, partnerId: string, amount: number) => void;
  onCollectStamp: (passId: string, landmarkName: string) => void;
}

const LANDMARK_NAMES = PLACES_DATA.filter((p) => p.category === 'landmark').map((p) => p.name);

export const PassQrScreen: React.FC<PassQrScreenProps> = ({
  passes,
  activePassId,
  onSelectPass,
  transactions,
  preselectedLodgingId,
  preselectedPartnerId,
  onIssuePass,
  onSpendVoucher,
  onCollectStamp,
}) => {
  const lodgings = useMemo(() => PLACES_DATA.filter((p) => p.category === 'lodging'), []);
  const partners = useMemo(() => PLACES_DATA.filter((p) => p.voucherEligible), []);

  const activePass = passes.find((p) => p.id === activePassId) ?? passes[0];

  // Voucher spend simulator form
  const [selectedPartnerId, setSelectedPartnerId] = useState<string>(
    preselectedPartnerId && partners.some((p) => p.id === preselectedPartnerId)
      ? preselectedPartnerId
      : partners[0].id
  );
  const [spendAmount, setSpendAmount] = useState<number>(10000);

  // Issue new demo pass form
  const [holderName, setHolderName] = useState<string>('박하양 (신규 시연객)');
  const [selectedLodgingId, setSelectedLodgingId] = useState<string>(
    preselectedLodgingId && lodgings.some((l) => l.id === preselectedLodgingId)
      ? preselectedLodgingId
      : lodgings[0].id
  );
  const [nights, setNights] = useState<number>(2);

  // Sync preselected props when user navigates from Screen 1
  React.useEffect(() => {
    if (preselectedPartnerId && partners.some((p) => p.id === preselectedPartnerId)) {
      setSelectedPartnerId(preselectedPartnerId);
    }
  }, [preselectedPartnerId, partners]);

  React.useEffect(() => {
    if (preselectedLodgingId && lodgings.some((l) => l.id === preselectedLodgingId)) {
      setSelectedLodgingId(preselectedLodgingId);
    }
  }, [preselectedLodgingId, lodgings]);

  const activePassTxs = useMemo(
    () => transactions.filter((t) => t.passCode === activePass.code),
    [transactions, activePass.code]
  );

  const qrPayload = useMemo(
    () =>
      JSON.stringify({
        service: 'Gyeongsan-StayLink-Pass-MVP',
        passCode: activePass.code,
        holder: activePass.holderName,
        stay: activePass.stayPlaceName,
        region: activePass.region,
        balanceKRW: activePass.balance,
        validUntil: activePass.checkOut,
      }),
    [activePass]
  );

  const expectedVoucherGrant = nights === 1 ? 30000 : nights === 2 ? 50000 : 70000;

  const handleSpendSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (spendAmount <= 0 || spendAmount > activePass.balance) return;
    onSpendVoucher(activePass.id, selectedPartnerId, spendAmount);
  };

  const handleIssueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!holderName.trim()) return;
    onIssuePass(holderName.trim(), selectedLodgingId, nights);
  };

  return (
    <section aria-label="경산 머뭄패스 QR 및 바우처 화면">
      <div className="screen-intro">
        <div>
          <h1>경산 머뭄패스 QR · 바우처 지갑</h1>
          <p>
            빈집 공유숙박 예약과 연동해 자동 발급되는 디지털 패스입니다. QR 결제 시연 시 운영 대시보드 통계가 실시간으로 반영됩니다.
          </p>
        </div>
        <div className="chip-group">
          {passes.map((pass) => (
            <button
              key={pass.id}
              type="button"
              className={`chip ${pass.id === activePass.id ? 'active' : ''}`}
              onClick={() => onSelectPass(pass.id)}
            >
              {pass.holderName.split(' ')[0]} · {pass.region} ({pass.balance.toLocaleString()}원)
            </button>
          ))}
        </div>
      </div>

      <div className="pass-layout">
        {/* Left: Digital Pass Ticket with live QR */}
        <div className="pass-ticket">
          <div className="pass-ticket-header">
            <div className="pass-ticket-top">
              <span style={{ fontSize: '0.8rem', fontWeight: 700, opacity: 0.92 }}>
                GYEONGSAN STAY-LINK PASS
              </span>
              <span className="pass-status-pill">● 사용 가능 · DEMO</span>
            </div>
            <div className="pass-holder-name">{activePass.holderName}</div>
            <div className="pass-stay-name">
              <MapPin size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
              {activePass.stayPlaceName} ({activePass.region})
            </div>

            <div className="pass-balance-box">
              <div>
                <div className="pass-balance-label">머뭄 바우처 잔액</div>
                <div style={{ fontSize: '0.73rem', opacity: 0.78 }}>
                  최초 지급 {activePass.initialBalance.toLocaleString()}원 ({activePass.nights}박 연계)
                </div>
              </div>
              <div className="pass-balance-value">{activePass.balance.toLocaleString()}원</div>
            </div>
          </div>

          <div className="pass-qr-section">
            <div className="qr-frame" aria-label="머뭄패스 QR 코드">
              <QRCodeSVG
                value={qrPayload}
                size={196}
                bgColor="#ffffff"
                fgColor="#1a2420"
                level="M"
              />
            </div>
            <div className="pass-code-text">{activePass.code}</div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 8 }}>
              경산 로컬 가맹점·체험장 단말기에 위 QR 코드를 제시하면 바우처가 즉시 차감됩니다.
            </p>
          </div>

          <div className="pass-ticket-footer">
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>체류 기간</div>
              <div style={{ fontWeight: 700 }}>
                <Calendar size={12} style={{ verticalAlign: '-1px', marginRight: 4 }} />
                {activePass.checkIn} ~ {activePass.checkOut}
              </div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>발급 일시</div>
              <div style={{ fontWeight: 700 }}>{activePass.issuedAt}</div>
            </div>

            {/* Landmark Stamp Mission */}
            <div style={{ gridColumn: '1 / -1', marginTop: 6 }}>
              <div
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  color: 'var(--text-secondary)',
                  marginBottom: 8,
                }}
              >
                경산 4대 거점 스탬프 투어 (인증 시 +2,000원 보너스 바우처)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {LANDMARK_NAMES.map((name) => {
                  const shortName = name.split(' ')[0];
                  const collected = activePass.stamps.includes(name);
                  return (
                    <button
                      key={name}
                      type="button"
                      className={`chip ${collected ? 'active' : ''}`}
                      style={{ fontSize: '0.75rem', padding: '5px 10px' }}
                      disabled={collected}
                      onClick={() => onCollectStamp(activePass.id, name)}
                      title={collected ? '스탬프 인증 완료' : '클릭하여 스탬프 인증 시뮬레이션 (+2,000원)'}
                    >
                      <CheckCircle2 size={12} style={{ marginRight: 4, verticalAlign: '-2px' }} />
                      {shortName} {collected ? '완료' : '+인증'}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive Demo Controls & History */}
        <div className="pass-controls-stack">
          {/* 1. Demo QR Spend */}
          <div className="card panel-box">
            <h2 className="panel-title">
              <QrCode size={18} color="var(--brand-accent)" />
              가맹점 QR 바우처 결제 시뮬레이션
            </h2>
            <form onSubmit={handleSpendSubmit}>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="partner-select">사용 가맹점 / 체험장 선택</label>
                  <select
                    id="partner-select"
                    value={selectedPartnerId}
                    onChange={(e) => setSelectedPartnerId(e.target.value)}
                  >
                    {partners.map((p) => (
                      <option key={p.id} value={p.id}>
                        [{p.region}] {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="spend-amount">결제 금액 (원)</label>
                  <input
                    id="spend-amount"
                    type="number"
                    min={1000}
                    step={500}
                    max={activePass.balance}
                    value={spendAmount}
                    onChange={(e) => setSpendAmount(Number(e.target.value))}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                <div className="chip-group">
                  {[5000, 10000, 15000, 20000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      className="chip"
                      onClick={() => setSpendAmount(Math.min(amt, activePass.balance))}
                    >
                      {amt.toLocaleString()}원
                    </button>
                  ))}
                </div>

                <button
                  id="simulate-qr-spend-btn"
                  type="submit"
                  className="btn btn-accent"
                  disabled={activePass.balance < spendAmount || spendAmount <= 0}
                >
                  <Wallet size={16} />
                  QR 결제 실행 ({spendAmount.toLocaleString()}원 차감)
                </button>
              </div>
              {activePass.balance < spendAmount && (
                <p style={{ fontSize: '0.8rem', color: 'var(--brand-accent)', marginTop: 8 }}>
                  잔액({activePass.balance.toLocaleString()}원)보다 큰 금액은 결제할 수 없습니다.
                </p>
              )}
            </form>
          </div>

          {/* 2. Issue New Demo Pass */}
          <div className="card panel-box">
            <h2 className="panel-title">
              <PlusCircle size={18} color="var(--brand-primary)" />
              신규 데모 머뭄패스 발급하기
            </h2>
            <form onSubmit={handleIssueSubmit}>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="holder-name">여행객 이름 (데모)</label>
                  <input
                    id="holder-name"
                    type="text"
                    value={holderName}
                    onChange={(e) => setHolderName(e.target.value)}
                    placeholder="예: 홍길동"
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="lodging-select">연계 빈집 공유숙박</label>
                  <select
                    id="lodging-select"
                    value={selectedLodgingId}
                    onChange={(e) => setSelectedLodgingId(e.target.value)}
                  >
                    {lodgings.map((l) => (
                      <option key={l.id} value={l.id}>
                        [{l.region}] {l.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="nights-select">숙박 일수 (자동 바우처 산정)</label>
                  <select
                    id="nights-select"
                    value={nights}
                    onChange={(e) => setNights(Number(e.target.value))}
                  >
                    <option value={1}>1박 2일 (바우처 30,000원)</option>
                    <option value={2}>2박 3일 (바우처 50,000원)</option>
                    <option value={3}>3박 4일 (바우처 70,000원)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <Sparkles size={14} style={{ verticalAlign: '-2px', marginRight: 4, color: 'var(--brand-gold)' }} />
                  발급 즉시 <strong>{expectedVoucherGrant.toLocaleString()}원</strong> 바우처 QR 패스 생성
                </span>
                <button id="issue-demo-pass-btn" type="submit" className="btn btn-primary">
                  데모 머뭄패스 즉시 발급
                </button>
              </div>
            </form>
          </div>

          {/* 3. Transaction History */}
          <div className="card panel-box">
            <h2 className="panel-title">
              <Receipt size={18} color="var(--brand-blue)" />
              선택 패스 바우처 이용 내역 ({activePassTxs.length}건)
            </h2>
            <div className="tx-list">
              {activePassTxs.map((tx) => (
                <div key={tx.id} className="tx-row">
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{tx.placeName}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {tx.region} · {tx.timestamp}
                    </div>
                  </div>
                  <div className={tx.type === 'SPEND' ? 'tx-amount-spend' : 'tx-amount-issue'}>
                    {tx.type === 'SPEND' ? '-' : '+'}
                    {tx.amount.toLocaleString()}원
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
