// EV battery SOH measurement log
// 새 측정 추가 방법: measurements 배열 "끝에" 한 줄을 추가하면
// 대시보드의 차트·피팅·예측이 자동으로 다시 계산됩니다.
// 형식: { date: "YYYY-MM-DD", km: 주행거리(정수), kwh: 현재 배터리 용량(kWh) }
// 출처: WattEver Battery Quick Certificate (발급일자 / 총 주행 거리 / 현재 배터리 용량)

window.EV_DATA = {
  vehicle: {
    model: "Volkswagen ID.4",
    modelYear: 2022,
    newCapacityKwh: 82.3,          // 인증서의 신품 배터리 용량 기준(총용량 정격)
    usableCapacityKwh: 77.0,       // 사용 가능(순) 용량, 폭스바겐 발표 기준. 보증 70% 환산에 사용
    inServiceDate: "2022-09-23",   // 실제 차량 인도일(사용자 제공, 무렵). 연환산 열화율 계산 기준.
    inServiceAssumed: false,       // true면 가정값으로 표시
    inServiceApprox: true          // 날짜가 근사값이면 true("무렵"으로 표시)
  },
  source: "WattEver Battery Quick Certificate",
  measurements: [
    { date: "2026-05-10", km: 116844, kwh: 76.8 },
    { date: "2026-05-14", km: 117181, kwh: 79.1 },
    { date: "2026-05-16", km: 117260, kwh: 79.0 },
    { date: "2026-05-18", km: 117396, kwh: 78.3 },
    { date: "2026-05-23", km: 117531, kwh: 78.0 },
    { date: "2026-05-24", km: 117685, kwh: 78.4 },
    { date: "2026-05-26", km: 117920, kwh: 77.1 },
    { date: "2026-05-30", km: 118023, kwh: 78.5 },
    { date: "2026-06-01", km: 118090, kwh: 79.1 },
    { date: "2026-06-06", km: 118236, kwh: 78.1 },
    { date: "2026-06-07", km: 118514, kwh: 78.9 },
    { date: "2026-06-14", km: 118864, kwh: 78.1 },
    { date: "2026-06-16", km: 119142, kwh: 77.8 },
    { date: "2026-06-20", km: 119312, kwh: 78.0 },
    { date: "2026-06-22", km: 119444, kwh: 79.4 },
    { date: "2026-06-26", km: 119574, kwh: 78.4 },
    { date: "2026-06-29", km: 119972, kwh: 77.8 },
    { date: "2026-07-03", km: 120121, kwh: 78.3 },
    { date: "2026-07-05", km: 120300, kwh: 78.2 },
    { date: "2026-09-24", km: 126182, kwh: 78.5 },
    { date: "2026-09-27", km: 126687, kwh: 78.6 },
    { date: "2026-10-11", km: 127642, kwh: 78.3 },
    { date: "2026-10-25", km: 128196, kwh: 78.8 },
    { date: "2026-10-26", km: 128450, kwh: 77.1 },
    { date: "2026-11-02", km: 129066, kwh: 77.9 },
    { date: "2026-11-16", km: 129695, kwh: 77.2 },
    { date: "2026-11-23", km: 129919, kwh: 76.9 }
  ]
};
