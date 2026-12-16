import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import {
  BASE_SHOP_SPEND,
  INITIAL_PASSES,
  INITIAL_TRANSACTIONS,
  MONTHLY_STATS_BASE,
  PLACES_DATA,
  type PassTransaction,
  type StayPass,
} from '../data/gyeongsanData';

interface AdminDashboardScreenProps {
  passes: StayPass[];
  transactions: PassTransaction[];
}

export const AdminDashboardScreen: React.FC<AdminDashboardScreenProps> = ({
  passes,
  transactions,
}) => {
  const sessionNewPassesCount = Math.max(0, passes.length - INITIAL_PASSES.length);

  const sessionNewSpends = useMemo(() => {
    const initialIds = new Set(INITIAL_TRANSACTIONS.map((t) => t.id));
    return transactions.filter((t) => t.type === 'SPEND' && !initialIds.has(t.id));
  }, [transactions]);

  const sessionSpendTotal = useMemo(
    () => sessionNewSpends.reduce((sum, t) => sum + t.amount, 0),
    [sessionNewSpends]
  );

  const totalVisits = useMemo(
    () => MONTHLY_STATS_BASE.reduce((sum, m) => sum + m.visits, 0) + sessionNewPassesCount * 2,
    [sessionNewPassesCount]
  );

  const totalPassesUsed = useMemo(
    () =>
      MONTHLY_STATS_BASE.reduce((sum, m) => sum + m.passesUsed, 0) +
      sessionNewSpends.length,
    [sessionNewSpends.length]
  );

  const SHOP_CHART_LABELS: Record<string, string> = {
    'shop-wachon-03': '와촌 산채비빔밥',
    'shop-namsan-02': '반곡지 찻집 연못',
    'shop-jain-01': '자인 대추방앗간',
    'shop-hayang-04': '하양 로컬푸드',
    'shop-apryang-05': '압량 막걸리양조장',
    'exp-jain-01': '자인단오 공예체험',
    'exp-namsan-03': '반곡지 필름출사',
    'exp-wachon-02': '갓바위 숲길트레킹',
    'exp-apryang-04': '삼성현 다도·서예',
  };

  const shopSpendData = useMemo(() => {
    const partners = PLACES_DATA.filter((p) => p.voucherEligible);
    return partners
      .map((partner) => {
        const base = BASE_SHOP_SPEND[partner.id] ?? { amount: 500000, count: 30 };
        const extraTxs = sessionNewSpends.filter((t) => t.placeId === partner.id);
        const extraAmount = extraTxs.reduce((s, t) => s + t.amount, 0);
        const totalAmount = base.amount + extraAmount;
        const cleanName = partner.name.replace('[샘플] ', '');
        return {
          id: partner.id,
          name: cleanName,
          shortName: SHOP_CHART_LABELS[partner.id] ?? cleanName,
          region: partner.region,
          category: partner.category === 'shop' ? '로컬상점' : '지역체험',
          spendKRW: totalAmount,
          spendManwon: Number((totalAmount / 10000).toFixed(1)),
          transactions: base.count + extraTxs.length,
        };
      })
      .sort((a, b) => b.spendKRW - a.spendKRW);
  }, [sessionNewSpends]);

  const totalVoucherSpendKRW = useMemo(
    () => shopSpendData.reduce((sum, s) => sum + s.spendKRW, 0),
    [shopSpendData]
  );

  const lodgingsWithLiveOccupancy = useMemo(() => {
    const initialIds = new Set(INITIAL_PASSES.map((p) => p.id));
    const newPasses = passes.filter((p) => !initialIds.has(p.id));
    return PLACES_DATA.filter((p) => p.category === 'lodging').map((lodging) => {
      const addedCount = newPasses.filter((p) => p.stayPlaceId === lodging.id).length;
      const baseOcc = lodging.occupancyRate ?? 70;
      return {
        ...lodging,
        liveOccupancyRate: Math.min(98, baseOcc + addedCount * 2),
      };
    });
  }, [passes]);

  const avgOccupancy = useMemo(() => {
    const sum = lodgingsWithLiveOccupancy.reduce((acc, l) => acc + l.liveOccupancyRate, 0);
    return Number((sum / lodgingsWithLiveOccupancy.length).toFixed(1));
  }, [lodgingsWithLiveOccupancy]);

  const monthlySeries = useMemo(() => {
    return MONTHLY_STATS_BASE.map((item, idx) => {
      if (idx !== MONTHLY_STATS_BASE.length - 1) return item;
      return {
        ...item,
        visits: item.visits + sessionNewPassesCount * 2,
        passesUsed: item.passesUsed + sessionNewSpends.length,
        voucherSpendManwon: Number(
          (item.voucherSpendManwon + sessionSpendTotal / 10000).toFixed(1)
        ),
      };
    });
  }, [sessionNewPassesCount, sessionNewSpends.length, sessionSpendTotal]);

  return (
    <section aria-label="지자체 운영 통계 및 지역소비 원장">
      <div className="doc-header">
        <div>
          <div className="doc-kicker">03 / MUNICIPAL ANALYTICS &amp; SETTLEMENT LEDGER</div>
          <h1>지자체 운영 통계 · 가맹점 소비 원장</h1>
          <p>
            집계 기간: 2026.07.01 ~ 2026.12.16 (최근 6개월 시연 샘플 기준). 2번 화면에서 실행한 신규 패스 발급 및 QR 바우처 결제가 아래 지표와 차트에 즉시 합산됩니다.
          </p>
        </div>
        <div className="doc-meta-right num">
          <div>
            실시간 시연 반영: 신규 패스 <strong>+{sessionNewPassesCount}건</strong> · 추가 결제{' '}
            <strong>+{sessionNewSpends.length}건</strong>
          </div>
          <div>출처: 공모전 시연용 샘플 데이터 (경산시 5개 읍·면 기준)</div>
        </div>
      </div>

      {/* 1. Executive Metrics Summary Ledger (NO STAT CARDS) */}
      <div className="panel admin-section">
        <div className="panel-header">
          <h2 className="panel-title">1. 핵심 운영 지표 요약표</h2>
          <span className="panel-caption">집계 기간: 2026.07 ~ 2026.12 · 단위: 명 / 건 / 원 / %</span>
        </div>
        <div className="data-table-wrap">
          <table className="data-table responsive-ledger">
            <thead>
              <tr>
                <th>지표 항목</th>
                <th>집계 기간</th>
                <th className="col-num">누적 실적</th>
                <th>단위</th>
                <th>세부 산출 기준 및 실시간 시연 반영</th>
                <th>데이터 구분</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="지표 항목" style={{ fontWeight: 700 }}>누적 체류 방문객</td>
                <td data-label="집계 기간" className="num">2026.07–2026.12</td>
                <td data-label="누적 실적" className="col-num num kpi-figure">{totalVisits.toLocaleString()}</td>
                <td data-label="단위">명</td>
                <td data-label="세부 기준" className="num">
                  신규 패스 1건당 평균 2인 (세션 +{sessionNewPassesCount * 2}명)
                </td>
                <td data-label="구분">
                  <span className="tag tag-sample">샘플 + 실시간</span>
                </td>
              </tr>
              <tr>
                <td data-label="지표 항목" style={{ fontWeight: 700 }}>머뭄패스 누적 사용</td>
                <td data-label="집계 기간" className="num">2026.07–2026.12</td>
                <td data-label="누적 실적" className="col-num num kpi-figure">{totalPassesUsed.toLocaleString()}</td>
                <td data-label="단위">건</td>
                <td data-label="세부 기준" className="num">
                  발급 대비 실사용률 87.4% (세션 추가 +{sessionNewSpends.length}건)
                </td>
                <td data-label="구분">
                  <span className="tag tag-sample">샘플 + 실시간</span>
                </td>
              </tr>
              <tr>
                <td data-label="지표 항목" style={{ fontWeight: 700 }}>가맹점 바우처 총 소비액</td>
                <td data-label="집계 기간" className="num">2026.07–2026.12</td>
                <td data-label="누적 실적" className="col-num num kpi-figure" style={{ color: 'var(--brand-accent)' }}>
                  {totalVoucherSpendKRW.toLocaleString()}
                </td>
                <td data-label="단위">원</td>
                <td data-label="세부 기준" className="num">
                  가맹점 5 + 체험장 4 합산 (세션 +{sessionSpendTotal.toLocaleString()}원)
                </td>
                <td data-label="구분">
                  <span className="tag tag-sample">샘플 + 실시간</span>
                </td>
              </tr>
              <tr>
                <td data-label="지표 항목" style={{ fontWeight: 700 }}>빈집 공유숙박 평균 가동률</td>
                <td data-label="집계 기간" className="num">2026.07–2026.12</td>
                <td data-label="누적 실적" className="col-num num kpi-figure" style={{ color: 'var(--brand-primary)' }}>
                  {avgOccupancy}
                </td>
                <td data-label="단위">%</td>
                <td data-label="세부 기준">5개 읍·면 샘플 숙소 실시간 평균 (명세표 연동)</td>
                <td data-label="구분">
                  <span className="tag tag-sample">샘플 + 실시간</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Flat Annotated Charts (Zero Gradients) */}
      <div className="charts-split">
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">2. 월별 체류 방문객 및 패스 사용 추이</h2>
            <span className="panel-caption">단위: 명 / 건 · 2026.07–12 [샘플]</span>
          </div>
          <div className="panel-body">
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlySeries} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="2 2" stroke="#d4cfc4" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#343d38' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#343d38' }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line
                    type="linear"
                    dataKey="visits"
                    name="체류 방문객 (명)"
                    stroke="#184c3b"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: '#184c3b' }}
                    isAnimationActive={false}
                  />
                  <Line
                    type="linear"
                    dataKey="passesUsed"
                    name="패스 사용 (건)"
                    stroke="#a93f22"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: '#a93f22' }}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">3. 가맹점·체험장별 바우처 소비 집계 (상위 6개소)</h2>
            <span className="panel-caption">단위: 만원 · 결제 시연 즉시 반영 [샘플]</span>
          </div>
          <div className="panel-body">
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={shopSpendData.slice(0, 6)}
                  layout="vertical"
                  margin={{ top: 6, right: 20, left: 10, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="2 2" stroke="#d4cfc4" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#343d38' }} unit="만" />
                  <YAxis
                    type="category"
                    dataKey="shortName"
                    width={118}
                    tick={{ fontSize: 11, fill: '#111613' }}
                  />
                  <Tooltip
                    formatter={(value: unknown) => [
                      `${Number(value).toLocaleString()}만원`,
                      '바우처 소비액',
                    ]}
                  />
                  <Bar
                    dataKey="spendManwon"
                    name="바우처 소비 (만원)"
                    fill="#a93f22"
                    radius={0}
                    isAnimationActive={false}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Regional Occupancy Ledger */}
      <div className="panel admin-section">
        <div className="panel-header">
          <h2 className="panel-title">4. 경산 읍·면별 빈집 공유숙박 가동률 명세표</h2>
          <span className="panel-caption">대상: 경산시 5개 읍·면 시연 샘플 숙소 · 단위: %</span>
        </div>
        <div className="data-table-wrap">
          <table className="data-table responsive-ledger">
            <thead>
              <tr>
                <th>읍·면</th>
                <th>빈집 공유숙박 시설명 [샘플]</th>
                <th>연계 대표 명소</th>
                <th>1박 요금</th>
                <th className="col-num">가동률 (%)</th>
              </tr>
            </thead>
            <tbody>
              {lodgingsWithLiveOccupancy.map((lodging) => {
                const occ = lodging.liveOccupancyRate;
                return (
                  <tr key={lodging.id}>
                    <td data-label="읍·면">
                      <span className="tag tag-lodging">{lodging.region}</span>
                    </td>
                    <td data-label="숙소명" style={{ fontWeight: 700 }}>{lodging.name}</td>
                    <td data-label="연계 명소" style={{ color: 'var(--ink-secondary)' }}>{lodging.linkedLandmark}</td>
                    <td data-label="1박 요금" className="num">{lodging.priceRange}</td>
                    <td data-label="가동률" className="col-num num">
                      <span>
                        <span className="bar-meter" aria-hidden="true">
                          <span className="bar-meter-fill" style={{ width: `${occ}%`, display: 'block' }} />
                        </span>
                        <strong>{occ}%</strong>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Live Pass Issuance & QR Settlement Log */}
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">5. 실시간 머뭄패스 발급 · QR 결제 원장</h2>
          <span className="panel-caption num">최근 {Math.min(transactions.length, 10)}건 · 단위: 원</span>
        </div>
        <div className="data-table-wrap">
          <table className="data-table responsive-ledger">
            <thead>
              <tr>
                <th>패스 번호</th>
                <th>발생 일시</th>
                <th>권역</th>
                <th>가맹점 / 내역</th>
                <th>구분</th>
                <th className="col-num">금액 (원)</th>
              </tr>
            </thead>
            <tbody>
              {transactions.slice(0, 10).map((tx) => (
                <tr key={tx.id}>
                  <td data-label="패스 번호" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                    {tx.passCode}
                  </td>
                  <td data-label="발생 일시" className="num" style={{ whiteSpace: 'nowrap', color: 'var(--ink-muted)', fontSize: '0.8rem' }}>
                    {tx.timestamp}
                  </td>
                  <td data-label="권역" style={{ whiteSpace: 'nowrap' }}>{tx.region}</td>
                  <td data-label="가맹점 / 내역" style={{ fontWeight: 600 }}>{tx.placeName}</td>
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
                        ? 'QR 사용'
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
    </section>
  );
};
