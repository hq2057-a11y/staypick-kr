/* ============================================================
   StayPick (스테이픽) — 사이트 설정 파일
   ------------------------------------------------------------
   · 사이트 이름, 6개 제휴사 ID·링크, SNS 링크를 여기서 한 번에 관리합니다.
   · 이 파일만 고치면 index.html / data.js / app.js 는 손대지 않아도 됩니다.
   · 빈 값("")은 버튼이 숨겨지고, 값을 채우면 해당 버튼이 자동으로 켜집니다.
   · 2026-12-29 나석준님 지시: "없는건 앞으로 숨겨 놓고 있는것만 노출" → 모든 호텔 제휴사에 hideWhenEmpty: true(링크 없는 제휴 버튼은 '준비중' 없이 숨김).
   ============================================================ */
window.STAYPICK_CONFIG = {
  /* 1) 브랜드 — 이름은 이 두 줄만 바꾸면 사이트 전체(헤더·제목·푸터)에 반영됩니다. */
  siteName: "StayPick",
  siteNameKo: "스테이픽",
  tagline: "한국인 인기 숙소 · 할인코드 · 투어·여행 꿀템 통합 허브",
  heroTitle: "한국인이 자주 찾는 숙소를 한곳에",
  heroSub: "위치·후기·가성비를 따져 고른 숙소 39곳과 제휴 할인 페이지, 투어·패스, 여행 준비물을 한 번에 확인하세요.",

  /* 2) 제휴 고지 (모든 탭 상단·푸터·숙소 상세에 표시) */
  disclaimer: "*안내되는 링크는 제휴 링크로, 예약·구매 시 일정액의 수수료를 제공받습니다.",
  priceNote: "날짜별 요금·빈 방은 각 예약 페이지에서 확인할 수 있습니다.",

  /* 3) 숙소 정보 기준일 (가격·평점 숫자는 쓰지 않습니다) */
  dataCheckedLabel: "2026.12 확인",

  /* 4) SNS 링크 — 비워 두면 해당 아이콘이 숨겨집니다. */
  social: {
    instagram: "https://www.instagram.com/staypic79/",
    threads: "https://www.threads.com/@staypic79",
    youtube: "",
    facebook: ""
  },

  /* 5) 제휴사 6곳
     ------------------------------------------------------------
     name              화면에 보이는 이름
     enabled           true일 때만 버튼이 켜집니다
     cid / id          제휴사 발급 ID (아고다 cid, 트립닷컴 alliance id 등)
     code              공식 할인코드. 확인된 코드가 있을 때만 적어 주세요.
                       → 값이 있으면 '코드 복사' 버튼과 코드 표시가 자동으로 바뀝니다.
     codes             장기 유효 할인코드가 여러 개일 때 배열로 적습니다.
                       [{ code: "코드", desc: "설명", period: "유효기간" }, ...]
                       → 값이 있으면 코드마다 코드명·설명·유효기간·개별 복사 버튼이 한 줄씩 표시됩니다.
                       (code는 단일 코드 호환용 필드이며, codes가 있으면 codes를 우선 사용합니다)
     promoUrl          공개 웹에서 확인한 공식 이벤트·할인 페이지 (항상 연결됨)
     affiliateUrl      제휴 전용 랜딩/링크가 따로 있으면 여기에. 비우면 promoUrl 사용
     hotelUrlTemplate  숙소별 제휴 링크 템플릿. {cid} {id} {hid} {hotelId} {slug} {name}
                       → 숙소 카드·상세의 해당 제휴사 버튼이 자동으로 켜집니다.
                       (hotelId 등 숙소별 값은 data.js 각 숙소의 ids: { 키: "값" } 에 입력)
     guide             '공식 안내 복사' 버튼이 클립보드로 복사하는 문구
     ------------------------------------------------------------ */
  partners: {
    agoda: {
      name: "아고다",
      enabled: true,
      cid: "1918921",
      id: "",
      code: "", // 공식 할인코드 확인 시 입력 (예: "") — 확인되지 않은 코드는 넣지 않습니다.
      promoUrl: "https://www.agoda.com/ko-kr/deals",
      affiliateUrl: "",
      hotelUrlTemplate: "https://www.agoda.com/partners/partnersearch.aspx?pcs=1&cid={cid}&hl=ko-kr&hid={hid}",
      hideWhenEmpty: true, // 2026-12-29: 링크 없는 숙소는 버튼 숨김('준비중' 미노출)
      guide: "[공식 할인 쿠폰 & 특가 페이지] https://www.agoda.com/ko-kr/deals — 공식 페이지에서 진행 중인 쿠폰을 확인한 뒤, 결제 화면에서 할인코드를 직접 입력해 적용하세요."
    },
    tripcom: {
      name: "트립닷컴",
      enabled: true, // 2026-12-27 반영: 숙소별 ID(data.js hotels[].ids.tripcom) 22/22곳 채움(kr.trip.com/detail/?hotelId= 실제 확인) → 숙소 카드·상세의 트립닷컴 버튼 활성화.
      cid: "21044653", // 트립닷컴 SID (사이트 ID) — app.js가 {cid}로 치환
      id: "3797926", // 트립닷컴 Allianceid (i 소문자, 대소문자 그대로 사용)
      code: "", // 공식 할인코드 없음 [확인]
      promoUrl: "https://kr.trip.com/sale/deals/?locale=ko-KR",
      affiliateUrl: "https://kr.trip.com/?Allianceid=3797926&SID=21044653&trip_sub1=&trip_sub3=D22672960", // 공통 제휴 랜딩 URL [확인]
      // 호텔 상세 URL 템플릿 [확인]. {hotelId}에는 data.js hotels[].ids.tripcom 값이 들어갑니다(없으면 app.js가 링크를 만들지 않고 '준비중' 표시 — 도시 검색 fallback 넣지 않음).
      // trip_sub1=staypick은 파일의 선택 입력 예시값 [확인]. trip_sub3=D22672960은 링크 생성기가 부여한 샘플 Ad ID로, 생성기 없이 고정 재사용 가능 여부는 [미확인].
      hotelUrlTemplate: "https://kr.trip.com/hotels/detail/?hotelId={hotelId}&Allianceid={id}&SID={cid}&trip_sub1=staypick&trip_sub3=D22672960",
      hideWhenEmpty: true, // 2026-12-29: 링크 없는 숙소는 버튼 숨김('준비중' 미노출)
      guide: "[트립닷컴] 프로모션 & 이벤트 페이지: https://kr.trip.com/sale/deals/?locale=ko-KR — 공식 페이지에서 최신 할인코드를 확인하세요. 할인코드는 예약·결제 단계에서 직접 입력하며, 앱 전용·선착순 조건이 붙을 수 있어요."
    },
    hotelscombined: {
      name: "호텔스컴바인",
      enabled: true, // 2026-12-28 반영: 숙소별 ID(data.js hotels[].ids.hotelscombined) 22/22곳 채움(카약 .ksp ID = 호텔스컴바인 /hotels-dateless/h{ID} 동일 ID, 22곳 실제 리다이렉트로 숙소명 일치 확인) → 숙소 카드·상세의 호텔스컴바인 버튼 활성화.
      cid: "",
      id: "kan_252820_563456", // KAYAK Affiliate Network 연동 코드 [확인] — a= 파라미터 사용(a_aid 아님). 같은 코드로 KAYAK 도메인도 지원되나 카약 별도 버튼은 추가하지 않음(나석준님 결정 2026-12-26).
      code: "", // 공식 할인코드 없음 [확인]
      promoUrl: "https://www.hotelscombined.co.kr/",
      affiliateUrl: "https://www.hotelscombined.co.kr/in?a=kan_252820_563456&lc=ko&url=%2Fhotels", // 공통(호텔) 제휴 랜딩 URL [확인]
      // 숙소별 딥링크 템플릿 [확인 — 2026-12-28 쭈니(@jjuni893) 비서 공식 안내 + 22곳 실측]. {hotelId}에는 data.js hotels[].ids.hotelscombined 값이 들어갑니다(없으면 app.js가 링크를 만들지 않고 '준비중' 표시 — 도시 검색 fallback 없음).
      // /in?a=kan_252820_563456&lc=ko&url=%2Fhotels-dateless%2Fh{ID} 요청이 hotelscombined.co.kr/Hotel/... 숙소 페이지로 301 리다이렉트되는 것을 22곳 모두 확인.
      hotelUrlTemplate: "https://www.hotelscombined.co.kr/in?a={id}&lc=ko&url=%2Fhotels-dateless%2Fh{hotelId}",
      hideWhenEmpty: true, // 2026-12-29: 링크 없는 숙소는 버튼 숨김('준비중' 미노출)
      guide: "[호텔스컴바인] 공식 사이트: https://www.hotelscombined.co.kr/ — 여러 여행 사이트의 숙소 가격을 한 번에 비교할 수 있어요. 별도 할인코드는 공식 페이지에서 확인하세요."
    },
    coupangtravel: {
      name: "쿠팡트래블",
      enabled: true, // 2026-12-26 반영: 공통 랜딩 + 숙소별 제휴 링크 20/22 적용(건너뛴 #17·#19는 data.js ids.coupangtravel 빈값 → 버튼 숨김).
      cid: "AF7333803", // 쿠팡 파트너스 트래킹 코드(lptag) [확인]
      id: "",
      code: "", // 공식 할인코드 없음 [미확인] — 쿠팡 파트너스 Open API에 할인코드 조회 엔드포인트 없음. 확인되지 않은 코드는 넣지 않습니다.
      promoUrl: "https://trip.coupang.com/",
      affiliateUrl: "https://link.coupang.com/a/jMNVG2uidM", // 쿠팡트래블 공통 랜딩(제휴 단축 링크, 302 검증·lptag=AF7333803) [확인]
      // 숙소별 제휴 단축 링크의 코드는 data.js hotels[].ids.coupangtravel 에 입력. {hotelId}에 치환됩니다.
      // 값이 비어 있는 숙소(현재 #17·#19)는 hideWhenEmpty:true 로 버튼을 숨깁니다('준비중' 미노출 — 도시 검색 fallback 없음).
      hotelUrlTemplate: "https://link.coupang.com/a/{hotelId}",
      hideWhenEmpty: true, // 2026-12-29: 링크 없는 숙소는 버튼 숨김('준비중' 미노출)
      guide: "[쿠팡트래블] 공식 사이트: https://trip.coupang.com/ — 숙박·티켓·패스 상품과 진행 중인 기획전·혜택은 공식 페이지에서 확인하세요."
    },
    myrealtrip: {
      name: "마이리얼트립",
      enabled: true, // 2026-12-26 반영: 공통 단축 링크 적용. 투어·패스 탭 15개 슬롯은 data.js tours[].links.myrealtrip에 투어·티켓 카테고리 단축 링크로 1차 연결.
      cid: "",
      id: "", // 고정 파라미터 ID 없음 [확인] — 링크별 mylink_id 방식이며 myrealt.rip 단축 링크만 수익 집계(수동 utm_source 부착은 집계 안 됨).
      code: "", // 공식 할인코드 없음 [확인]
      promoUrl: "https://www.myrealtrip.com/promotions/now",
      affiliateUrl: "https://myrealt.rip/1LT9wdf", // 홈 공통 단축 링크 [확인]
      hotelUrlTemplate: "", // 숙소 예약 버튼은 추가하지 않기로 확정(나석준님 2026-12-26) → 비워 둠
      guide: "[마이리얼트립] '지금 특가' 페이지: https://www.myrealtrip.com/promotions/now — 진행 중인 쿠폰·특가를 확인하세요. 쿠폰은 페이지 상단에서 받은 뒤 결제할 때 적용합니다."
    },
    klook: {
      name: "클룩",
      enabled: true, // 2026-12-26 반영: aid·공통 랜딩 적용. 투어·패스 탭 15개 슬롯 링크(data.js tours[].links.klook)도 채움.
      cid: "",
      id: "32838", // 클룩 어필리에이트 aid [확인] — www.klook.com만 사용(s.klook.com은 트래킹 불가)
      code: "", // 2026-12-27부터 아래 codes 배열로 관리(단일 코드 호환용 필드는 빈값)
      // 공식 할인코드 6종 (2026-12-27 나석준님 확정 지시를 윤비서가 전달한 목록. 2026-12-31 만료 임박 코드는 제외)
      // 개별 코드의 대상 상품·세부 조건은 클룩 프로모션·쿠폰코드 페이지에서 확인 필요 [미확인].
      codes: [
        { code: "BUSLAUNCH5", desc: "일본 버스 티켓 5% 할인", period: "~2027-01-31" },
        { code: "TAKAYAMA2800", desc: "JR 다카야마·호쿠리쿠 패스 + 후쿠이 패스 3,000엔 할인", period: "~2027-03-31" },
        { code: "JRBUSAN26", desc: "하우스텐보스 티켓 + JR 큐슈 왕복 5% 할인", period: "~2027-03-31" },
        { code: "HQHOTEL24", desc: "헝친 지정 호텔 최대 24달러 할인", period: "~2027-02-14" },
        { code: "HQATT24", desc: "헝친 지정 어트랙션 최대 24달러 할인", period: "~2027-02-14" },
        { code: "HOTELONAPP", desc: "(앱 전용) 앱 첫 숙소 예약 5% 할인", period: "상시 (~2200-12-31)" }
      ],
      promoUrl: "https://www.klook.com/ko/deals/",
      affiliateUrl: "https://www.klook.com/ko/?aid=32838", // 공통 제휴 랜딩 URL [확인]
      hotelUrlTemplate: "", // 클룩·마이리얼트립 숙소 예약 버튼은 추가하지 않기로 확정(나석준님 2026-12-26) → 비워 둠
      guide: "[클룩] 공식 할인코드 6종 — BUSLAUNCH5: 일본 버스 티켓 5% 할인 (~2027-01-31) / TAKAYAMA2800: JR 다카야마·호쿠리쿠 패스 + 후쿠이 패스 3,000엔 할인 (~2027-03-31) / JRBUSAN26: 하우스텐보스 티켓 + JR 큐슈 왕복 5% 할인 (~2027-03-31) / HQHOTEL24: 헝친 지정 호텔 최대 24달러 할인 (~2027-02-14) / HQATT24: 헝친 지정 어트랙션 최대 24달러 할인 (~2027-02-14) / HOTELONAPP: (앱 전용) 앱 첫 숙소 예약 5% 할인 (상시, ~2200-12-31). 대상 상품·세부 조건은 클룩 프로모션·쿠폰코드 페이지에서 확인하세요. 쿠폰코드는 예약 상세정보 입력 단계의 '쿠폰'란에서 입력할 수 있어요. 프로모션·쿠폰코드 페이지: https://www.klook.com/ko/deals/"
    },
    yeogi: {
      name: "여기어때",
      enabled: true, // 2026-12-29 반영: 세시간전(3hoursahead) 여기어때 제휴링크 15/24곳 발급(숙소명·주소 일치 확인) → 숙소 상세의 여기어때 버튼 활성화.
      cid: "",
      id: "",
      code: "", // 공식 할인코드 없음
      promoUrl: "",
      affiliateUrl: "",
      // 숙소별 단축 제휴링크(https://3ha.in/r/…)를 data.js hotels[].ids.yeogi 에 그대로 입력합니다. {hotelId}에 그 값이 들어갑니다.
      // 링크가 없는 숙소는 hideWhenEmpty:true 로 버튼을 숨깁니다('준비중' 표시 없음 — 도시 검색 fallback 없음).
      hotelUrlTemplate: "{hotelId}",
      hideWhenEmpty: true,
      guide: "[여기어때] 숙소별 제휴 링크로 연결되는 숙소만 버튼이 표시됩니다."
    },
    nol: {
      name: "NOL mate",
      enabled: true, // 2026-12-29 반영: NOL mate 국내 숙소 링크 3곳(#4 그랜드 조선 부산 WYldjL · #7 롯데시티호텔 대전 3NH2qB · #24 스탠포드 호텔 앤 리조트 통영 Pwm0T1)만 연결(사용자 캡처 확인). 나머지 숙소는 ids.nol 빈값 + hideWhenEmpty:true → 버튼 숨김('준비중' 미노출).
      cid: "",
      id: "",
      code: "",
      promoUrl: "",
      affiliateUrl: "",
      hotelUrlTemplate: "{hotelId}",
      hideWhenEmpty: true,
      guide: "[NOL mate] 숙소별 제휴 링크로 연결되는 숙소만 버튼이 표시됩니다."
    }
  },

  /* 6) 여행 준비물 — 쿠팡 파트너스 추천템 자리
     · 개별 상품 링크·상품 사진은 data.js의 gear[].link·gear[].image 에 넣습니다.
     · enabled를 true로 바꾸고 링크를 채우면 '쿠팡에서 보기' 버튼이 켜집니다. */
  coupangPartners: {
    name: "쿠팡 파트너스",
    enabled: true, // 2026-12-31 2차 개편: 여행 준비물 32종(8개 품목 × 4종, 실제 상품 사진) — deeplink 단축 링크(link.coupang.com, 302 검증·lptag=AF7333803)·productImage 32/32 HTTP 200 확인
    note: "쿠팡 파트너스 제휴 링크로 여행 준비물 32종을 연결했어요. 품목마다 여러 상품을 골라 볼 수 있어요."
  }
};
