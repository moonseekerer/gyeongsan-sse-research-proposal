import React, { useMemo, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Check } from 'lucide-react';
import {
  PLACES_DATA,
  VOUCHER_GRANT_RULES,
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

  const [selectedPartnerId, setSelectedPartnerId] = useState<string>(
    preselectedPartnerId && partners.some((p) => p.id === preselectedPartnerId)
      ? preselectedPartnerId
      : partners[0].id
  );
  const [spendAmount, setSpendAmount] = useState<number>(10000);

  const [holderName, setHolderName] = useState<string>('박하양');
  const [selectedLodgingId, setSelectedLodgingId] = useState<string>(
    preselectedLodgingId && lodgings.some((l) => l.id === preselectedLodgingId)
      ? preselectedLodgingId
      : lodgings[0].id
  );
  const [nights, setNights] = useState<number>(2);
  const [actionTab, setActionTab] = useState<'spend' | 'issue'>(
    preselectedLodgingId && !preselectedPartnerId ? 'issue' : 'spend'
  );

  React.useEffect(() => {
    if (preselectedPartnerId && partners.some((p) => p.id === preselectedPartnerId)) {
      setSelectedPartnerId(preselectedPartnerId);
      setActionTab('spend');
    }
  }, [preselectedPartnerId, partners]);

  React.useEffect(() => {
    if (preselectedLodgingId && lodgings.some((l) => l.id === preselectedLodgingId)) {
      setSelectedLodgingId(preselectedLodgingId);
      setActionTab('issue');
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

  const expectedVoucherGrant =
    VOUCHER_GRANT_RULES.find((r) => r.nights === nights)?.amount ?? 50000;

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
    <section aria-label="경산 머뭄패스 QR 전자증표 및 바우처 정산">
      <div className="doc-header">
        <div>
          <h1>경산 머뭄패스 · QR 바우처 정산</h1>
          <p>
            1박 30,000원 · 2박 50,000원 · 3박 70,000원 지급 (4대 명소 스탬프 인증 시 개소당 +2,000원).
          </p>
        </div>
        <div className="doc-meta-right num">
          <div>보유 패스 <strong>{passes.length}건</strong></div>
          <div>선택 패스 <strong>{activePass.code}</strong></div>
        </div>
      </div>

      {/* Active Pass Selector Strip */}
      <div className="pass-selector-bar" role="group" aria-label="시연 패스 선택">
        <span className="filter-label" style={{ minWidth: 'auto', marginRight: 4 }}>
          발급 패스 선택
        </span>
        {passes.map((pass) => (
          <button
            key={pass.id}
            type="button"
            className={`seg-btn num ${pass.id === activePass.id ? 'active' : ''}`}
            onClick={() => onSelectPass(pass.id)}
          >
            {pass.code} · {pass.holderName.split(' ')[0]} ({pass.region} · {pass.balance.toLocaleString()}원)
          </button>
        ))}
      </div>

      <div className="pass-split">
        {/* Left: Printed Municipal Transit Pass Document */}
        <article className="municipal-pass" aria-label="경산 머뭄패스 전자증표">
          <div className="pass-band">
            <div className="pass-band-top">
              <span>경산 머뭄패스</span>
              <span className="pass-status-box">
                {activePass.status === 'ACTIVE' ? '유효' : '만료'}
              </span>
            </div>
            <div className="pass-holder">{activePass.holderName}</div>
            <div className="pass-stay-line">
              {activePass.stayPlaceName} ({activePass.region})
            </div>
          </div>

          <div className="pass-balance-strip">
            <div className="pass-balance-cell">
              <div className="pass-cell-label">현재 바우처 잔액</div>
              <div className="pass-cell-amount num">{activePass.balance.toLocaleString()}원</div>
            </div>
            <div className="pass-balance-cell">
              <div className="pass-cell-label">최초 지급액 ({activePass.nights}박 기준)</div>
              <div className="pass-cell-sub num">{activePass.initialBalance.toLocaleString()}원</div>
            </div>
          </div>

          <div className="pass-qr-block">
            <div className="qr-box" aria-label="머뭄패스 QR 코드">
              <QRCodeSVG
                value={qrPayload}
                size={192}
                bgColor="#ffffff"
                fgColor="#111613"
                level="M"
              />
            </div>
            <div className="pass-serial">{activePass.code}</div>
          </div>

          <table className="spec-table">
            <tbody>
              <tr>
                <th>체류 기간</th>
                <td className="num">
                  {activePass.checkIn} ~ {activePass.checkOut} ({activePass.nights}박)
                </td>
              </tr>
              <tr>
                <th>발급 일시</th>
                <td className="num">{activePass.issuedAt}</td>
              </tr>
              <tr>
                <th>사용 가능처</th>
                <td>경산시 5개 읍·면 제휴 가맹점 9개소</td>
              </tr>
            </tbody>
          </table>

          <div className="stamp-section">
            <div className="stamp-header num">
              경산 4대 명소 스탬프 인증 ({activePass.stamps.length}/4 완료 · 1개소당 +2,000원)
            </div>
            <div className="stamp-grid">
              {LANDMARK_NAMES.map((name) => {
                const shortName = name.split(' (')[0];
                const collected = activePass.stamps.includes(name);
                return (
                  <button
                    key={name}
                    type="button"
                    className={`stamp-cell ${collected ? 'done' : ''}`}
                    disabled={collected}
                    onClick={() => onCollectStamp(activePass.id, name)}
                    title={collected ? '스탬프 인증 완료' : '클릭하여 스탬프 인증 시연 (+2,000원)'}
                  >
                    <span>{shortName}</span>
                    <span>
                      {collected ? <Check size={13} strokeWidth={2.5} /> : '+2,000원'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </article>

        {/* Right: Tabbed Action Panel (QR Spend | Issue Pass) + Transaction Ledger */}
        <div className="pass-right-stack">
          <div className="panel">
            <div className="action-tabs" role="tablist" aria-label="머뭄패스 작업 선택">
              <button
                type="button"
                role="tab"
                aria-selected={actionTab === 'spend'}
                className={`action-tab ${actionTab === 'spend' ? 'active-accent' : ''}`}
                onClick={() => setActionTab('spend')}
              >
                가맹점 QR 바우처 결제
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={actionTab === 'issue'}
                className={`action-tab ${actionTab === 'issue' ? 'active' : ''}`}
                onClick={() => setActionTab('issue')}
              >
                신규 머뭄패스 발급
              </button>
            </div>

            {actionTab === 'spend' ? (
              <div className="panel-body">
                <form onSubmit={handleSpendSubmit}>
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="partner-select">사용 가맹점 · 체험장</label>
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
                        type="text"
                        inputMode="numeric"
                        className="num"
                        value={spendAmount === 0 ? '' : String(spendAmount)}
                        placeholder="예: 10000"
                        onChange={(e) => {
                          const digits = e.target.value.replace(/[^0-9]/g, '');
                          setSpendAmount(digits ? Number(digits) : 0);
                        }}
                      />
                    </div>
                  </div>

                  <div className="form-actions">
                    <div className="seg-group">
                      {[5000, 10000, 15000, 20000].map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          className="seg-btn num"
                          onClick={() => setSpendAmount(Math.min(amt, activePass.balance))}
                        >
                          {amt.toLocaleString()}원
                        </button>
                      ))}
                    </div>

                    <button
                      id="simulate-qr-spend-btn"
                      type="submit"
                      className="btn btn-accent num"
                      disabled={activePass.balance < spendAmount || spendAmount <= 0}
                    >
                      QR 결제 실행 ({spendAmount.toLocaleString()}원 차감)
                    </button>
                  </div>

                  {activePass.balance < spendAmount && (
                    <p style={{ fontSize: '0.8rem', color: 'var(--brand-accent)', marginTop: 8 }}>
                      잔액({activePass.balance.toLocaleString()}원)을 초과하는 금액은 결제할 수 없습니다.
                    </p>
                  )}
                </form>
              </div>
            ) : (
              <div className="panel-body">
                <form onSubmit={handleIssueSubmit}>
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="holder-name">여행객 성명</label>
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
                      <label htmlFor="nights-select">숙박 일수</label>
                      <select
                        id="nights-select"
                        value={nights}
                        onChange={(e) => setNights(Number(e.target.value))}
                      >
                        {VOUCHER_GRANT_RULES.map((rule) => (
                          <option key={rule.nights} value={rule.nights}>
                            {rule.label} ({rule.amount.toLocaleString()}원 지급)
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-actions">
                    <span style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }} className="num">
                      발급 예정 바우처: <strong>{expectedVoucherGrant.toLocaleString()}원</strong>
                    </span>
                    <button id="issue-demo-pass-btn" type="submit" className="btn btn-primary">
                      머뭄패스 발급
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* 3. Transaction Ledger Table */}
          <div className="panel">
            <div className="panel-header">
              <h2 className="panel-title">바우처 거래 원장</h2>
              <span className="panel-caption num">총 {activePassTxs.length}건 · 단위: 원</span>
            </div>
            <div className="data-table-wrap">
              <table className="data-table responsive-ledger">
                <thead>
                  <tr>
                    <th>발생 일시</th>
                    <th>가맹점 / 내역</th>
                    <th>권역</th>
                    <th>구분</th>
                    <th className="col-num">금액 (원)</th>
                  </tr>
                </thead>
                <tbody>
                  {activePassTxs.map((tx) => (
                    <tr key={tx.id}>
                      <td data-label="발생 일시" className="num" style={{ whiteSpace: 'nowrap', color: 'var(--ink-muted)', fontSize: '0.8rem' }}>
                        {tx.timestamp}
                      </td>
                      <td data-label="가맹점 / 내역" style={{ fontWeight: 600 }}>{tx.placeName}</td>
                      <td data-label="권역" style={{ whiteSpace: 'nowrap' }}>{tx.region}</td>
                      <td data-label="구분">
                        <span
                          className={`tag ${
                            tx.type === 'SPEND'
                              ? 'tag-shop'
                              : tx.type === 'STAMP'
                                ? 'tag-landmark'
                                : 'tag-lodging'
                          }`}
                        >
                          {tx.type === 'SPEND'
                            ? 'QR 차감'
                            : tx.type === 'STAMP'
                              ? '스탬프 적립'
                              : '패스 발급'}
                        </span>
                      </td>
                      <td data-label="금액 (원)" className={`col-num num ${tx.type === 'SPEND' ? 'tx-spend' : 'tx-issue'}`}>
                        {tx.type === 'SPEND' ? '-' : '+'}
                        {tx.amount.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
