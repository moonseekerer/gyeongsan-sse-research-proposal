import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
  Legend,
} from 'recharts';
import { Users, TicketCheck, Coins, BedDouble, TrendingUp, Store } from 'lucide-react';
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
  // Compute live deltas created during this interactive demo session
  const sessionNewPassesCount = Math.max(0, passes.length - INITIAL_PASSES.length);
  const sessionNewSpends = useMemo(() => {
    const initialIds = new Set(INITIAL_TRANSACTIONS.map((t) => t.id));
    return transactions.filter((t) => t.type === 'SPEND' && !initialIds.has(t.id));
  }, [transactions]);

  const sessionSpendTotal = useMemo(
    () => sessionNewSpends.reduce((sum, t) => sum + t.amount, 0),
    [sessionNewSpends]
  );

  // KPI calculations
  const totalVisits = useMemo(
    () => MONTHLY_STATS_BASE.reduce((sum, m) => sum + m.visits, 0) + sessionNewPassesCount * 2,
    [sessionNewPassesCount]
  );

  const totalPassesUsed = useMemo(
    () =>
      MONTHLY_STATS_BASE.reduce((sum, m) => sum + m.passesUsed, 0) +
      sessionNewSpends.length +
      sessionNewPassesCount,
    [sessionNewSpends.length, sessionNewPassesCount]
  );

  const shopSpendData = useMemo(() => {
    const partners = PLACES_DATA.filter((p) => p.voucherEligible);
    return partners
      .map((partner) => {
        const base = BASE_SHOP_SPEND[partner.id] ?? { amount: 500000, count: 30 };
        const extraTxs = sessionNewSpends.filter((t) => t.placeId === partner.id);
        const extraAmount = extraTxs.reduce((s, t) => s + t.amount, 0);
        const totalAmount = base.amount + extraAmount;
        return {
          id: partner.id,
          name: partner.name.replace('[샘플] ', ''),
          shortName:
            partner.name.replace('[샘플] ', '').length > 10
              ? partner.name.replace('[샘플] ', '').slice(0, 10) + '…'
              : partner.name.replace('[샘플] ', ''),
          region: partner.region,
          category: partner.category === 'shop' ? '로컬상점' : '지역체험',
          spendKRW: totalAmount,
          spendManwon: Math.round(totalAmount / 10000),
          transactions: base.count + extraTxs.length,
        };
      })
      .sort((a, b) => b.spendKRW - a.spendKRW);
  }, [sessionNewSpends]);

  const totalVoucherSpendKRW = useMemo(
    () => shopSpendData.reduce((sum, s) => sum + s.spendKRW, 0),
    [shopSpendData]
  );

  const lodgings = useMemo(() => PLACES_DATA.filter((p) => p.category === 'lodging'), []);

  const avgOccupancy = useMemo(() => {
    const sum = lodgings.reduce((acc, l) => acc + (l.occupancyRate ?? 70), 0);
    return Math.min(98, Math.round(sum / lodgings.length + sessionNewPassesCount * 0.5));
  }, [lodgings, sessionNewPassesCount]);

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
    <section aria-label="경산 머뭄패스 지자체 운영 통계 대시보드">
      <div className="screen-intro">
        <div>
          <h1>지자체 운영 · 지역경제 파급효과 대시보드</h1>
          <p>
            경산시 읍·면 빈집 공유숙박 가동률과 머뭄패스 바우처 소비 흐름을 실시간 모니터링합니다. (공모전 시연용 샘플 데이터 기반 + 실시간 데모 반영)
          </p>
        </div>
        <span className="badge badge-lodging">
          실시간 시연 반영: 신규 패스 +{sessionNewPassesCount}건 · 추가 결제 +{sessionNewSpends.length}건
        </span>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="card kpi-card">
          <div className="kpi-top">
            <span>누적 체류 방문객 (최근 6개월)</span>
            <Users size={18} color="var(--brand-primary)" />
          </div>
          <div className="kpi-value">{totalVisits.toLocaleString()}명</div>
          <div className="kpi-delta">전년 동기간 대비 +34.2% (샘플 추정)</div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-top">
            <span>머뭄패스 누적 사용 건수</span>
            <TicketCheck size={18} color="var(--brand-blue)" />
          </div>
          <div className="kpi-value">{totalPassesUsed.toLocaleString()}건</div>
          <div className="kpi-delta">발급 대비 바우처 실사용률 87.4%</div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-top">
            <span>가맹점 바우처 총 소비액</span>
            <Coins size={18} color="var(--brand-accent)" />
          </div>
          <div className="kpi-value">
            {(totalVoucherSpendKRW / 10000).toLocaleString(undefined, { maximumFractionDigits: 1 })}만원
          </div>
          <div className="kpi-delta">
            실시간 추가 결제 +{sessionSpendTotal.toLocaleString()}원 반영
          </div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-top">
            <span>빈집 공유숙박 평균 가동률</span>
            <BedDouble size={18} color="var(--brand-gold)" />
          </div>
          <div className="kpi-value">{avgOccupancy}%</div>
          <div className="kpi-delta">주말 평균 92% · 평일 워케이션 64%</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        <div className="card chart-card">
          <h2 className="panel-title">
            <TrendingUp size={18} color="var(--brand-primary)" />
            월별 체류 방문객 및 머뭄패스 사용 추이
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            단위: 방문객(명), 패스 사용(건) · 10월 단풍·축제 시즌 피크 반영 (샘플)
          </p>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySeries} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="visitFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1d5642" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#1d5642" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="passFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#c55730" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#c55730" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4ddd0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#4a5952' }} />
                <YAxis tick={{ fontSize: 12, fill: '#4a5952' }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area
                  type="monotone"
                  dataKey="visits"
                  name="체류 방문객(명)"
                  stroke="#1d5642"
                  strokeWidth={2.5}
                  fill="url(#visitFill)"
                />
                <Area
                  type="monotone"
                  dataKey="passesUsed"
                  name="패스 사용(건)"
                  stroke="#c55730"
                  strokeWidth={2.5}
                  fill="url(#passFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card chart-card">
          <h2 className="panel-title">
            <Store size={18} color="var(--brand-accent)" />
            가맹점·체험장별 바우처 소비액 (만원)
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            머뭄패스 QR 결제 시연 시 해당 가맹점 막대가 즉시 증가합니다.
          </p>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={shopSpendData.slice(0, 6)}
                layout="vertical"
                margin={{ top: 8, right: 20, left: 20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e4ddd0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12, fill: '#4a5952' }} unit="만" />
                <YAxis
                  type="category"
                  dataKey="shortName"
                  width={142}
                  tick={{ fontSize: 11, fill: '#1a2420' }}
                />
                <Tooltip
                  formatter={(value: unknown) => [`${Number(value).toLocaleString()}만원`, '바우처 소비']}
                />
                <Bar dataKey="spendManwon" name="바우처 소비(만원)" fill="#c55730" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Tables: Lodging Occupancy & Live Pass Logs */}
      <div className="charts-grid">
        <div className="card panel-box">
          <h2 className="panel-title">읍·면별 빈집 공유숙박 가동률 현황 (샘플)</h2>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>읍·면</th>
                  <th>빈집 숙소명</th>
                  <th>연계 대표명소</th>
                  <th>가동률</th>
                </tr>
              </thead>
              <tbody>
                {lodgings.map((lodging) => {
                  const occ = lodging.occupancyRate ?? 70;
                  return (
                    <tr key={lodging.id}>
                      <td>
                        <span className="badge badge-lodging">{lodging.region}</span>
                      </td>
                      <td style={{ fontWeight: 700 }}>{lodging.name.replace('[샘플] ', '')}</td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                        {lodging.linkedLandmark}
                      </td>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        <div className="progress-track">
                          <div className="progress-fill" style={{ width: `${occ}%` }} />
                        </div>
                        <strong>{occ}%</strong>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card panel-box">
          <h2 className="panel-title">실시간 머뭄패스 발급 · QR 결제 로그</h2>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>패스 코드</th>
                  <th>장소 / 내역</th>
                  <th>구분</th>
                  <th>금액</th>
                </tr>
              </thead>
              <tbody>
                {transactions.slice(0, 7).map((tx) => (
                  <tr key={tx.id}>
                    <td style={{ fontFamily: 'monospace', fontSize: '0.76rem', whiteSpace: 'nowrap' }}>
                      {tx.passCode}
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{tx.placeName}</div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        {tx.region} · {tx.timestamp}
                      </div>
                    </td>
                    <td>
                      <span
                        className={`badge ${tx.type === 'SPEND' ? 'badge-shop' : 'badge-lodging'}`}
                      >
                        {tx.type === 'SPEND' ? 'QR 사용' : '패스 발급'}
                      </span>
                    </td>
                    <td
                      style={{
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        color: tx.type === 'SPEND' ? 'var(--brand-accent)' : 'var(--brand-primary)',
                      }}
                    >
                      {tx.type === 'SPEND' ? '-' : '+'}
                      {tx.amount.toLocaleString()}원
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
