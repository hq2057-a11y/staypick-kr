/* ============================================================
   StayPick — 3채널(스테이픽 · 트립픽 · 트립픽미) 통합 여행 허브 콘텐츠 데이터
   ------------------------------------------------------------
   · hotels : 숙소 25곳 (#01 ~ #25). #21·#22는 2026-12-25, #23은 2026-12-26, #24는 2026-12-27 추가분.
              #25 쏠비치 삼척은 2026-12-28 트립픽(@trippickup) 첫 숙소(channel: "trippick").
   · channel: 숙소를 소개한 채널 키 — "staypick" | "trippick" | "trippickme" (config.js channels 와 일치).
               채널 필터·채널 배지·전용 주소 ?ch= 에서 사용합니다.
   · spotlight : 상단 고정 '🔥 방금 릴스에 나온 숙소' 영역에 띄울 숙소 번호 (최신 릴스 순, 첫 번째 = 메인 카드).
                 채널 전용 주소(?ch=)로 들어오면 그 채널의 최신 숙소를 우선 표시합니다(app.js).
   · img / images : 대표 사진(img, 첫 장) + 갤러리 사진 배열(images, 첫 장 = img).
                    2장 이상이면 카드 캐러셀·상세 썸네일 갤러리로 표시됩니다.
   · deals  : 할인코드·이벤트 6개 제휴사 (링크·코드는 config.js)
   · tours  : 투어·교통패스·eSIM 자리 (마이리얼트립·클룩 연동 구조)
   · gear   : 여행 준비물 8종 (쿠팡 파트너스 제휴 링크 연결)
   ------------------------------------------------------------
   [데이터 원칙]
   · 확인되지 않은 가격·평점·후기 수·할인코드는 쓰지 않습니다.
   · '최저가' 표현은 쓰지 않습니다.
   · 아고다 링크는 hid 로 자동 생성됩니다 (config.js partners.agoda).
   · themes 값: onsen | station | family | view | infinity
   · rank: 먼저 소개한 순서 (인기순 정렬 = 이 순서)
   ============================================================ */
window.STAYPICK_DATA = {
  themes: [
    { id: "all", label: "전체" },
    { id: "onsen", label: "온천·노천탕" },
    { id: "station", label: "역 도보권" },
    { id: "family", label: "가족" },
    { id: "view", label: "뷰맛집" },
    { id: "infinity", label: "인피니티풀" },
    { id: "pool", label: "온수풀·스파" },
    { id: "hocance", label: "호캉스" }
  ],

  /* 상단 고정 '🔥 방금 릴스에 나온 숙소' — 최신 릴스 순. 첫 번째가 메인 카드, 나머지가 서브 카드. */
  spotlight: [24, 23],

  hotels: [
    {
      num: 1,
      channel: "staypick",
      slug: "kyoto-onyado-nono",
      name: "온야도 노노 교토 시치조",
      nameEn: "Onyado Nono Kyoto Shichijo",
      country: "일본",
      city: "교토",
      keyword: "교토",
      hid: "11105749",
      ids: { coupangtravel: "jMOi29a4Hs", tripcom: "52661643", hotelscombined: "7185973" }, // #01 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/01_kyoto.jpg",
      images: ["images/01_kyoto.jpg", "images/01_kyoto_2.jpg", "images/01_kyoto_3.jpg", "images/01_kyoto_4.jpg", "images/01_kyoto_5.jpg"],
      desc: "JR 교토역 도보 7분, 전관 다다미와 2층 구조 천연온천 대욕장·무료 야식 소바",
      tags: ["천연온천", "전관 다다미", "무료 야식 소바"],
      themes: ["onsen", "station", "family"],
      points: [
        "JR 교토역 중앙구 출입구에서 도보 7분",
        "2층 구조 천연온천 대욕장 · 반노천 바위탕",
        "무료 야식 소바·아이스크림, 유바 올린 해산물덮밥 조식"
      ],
      tip: "야식 소바는 밤 9시 이후 제공돼요. 대욕장이 2층 구조라 방을 고를 때 동선을 확인해 보세요.",
      reel: "https://www.instagram.com/reel/DhU2S2Yy9so/",
      rank: 10
    },
    {
      num: 2,
      channel: "staypick",
      slug: "sapporo-granbell",
      name: "그랑벨 호텔 스스키노",
      nameEn: "Granbell Hotel Susukino",
      country: "일본",
      city: "삿포로",
      keyword: "삿포로",
      hid: "23540058",
      ids: { coupangtravel: "jMOi3gu7DU", tripcom: "77274627", hotelscombined: "7580935" }, // #02 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/02_sapporo.jpg",
      images: ["images/02_sapporo.jpg", "images/02_sapporo_2.jpg", "images/02_sapporo_3.jpg", "images/02_sapporo_4.jpg", "images/02_sapporo_5.jpg"],
      desc: "호스이스스키노역 4번 출구 도보 1분, 17층 하늘 노천탕과 깔끔한 모던 객실이 돋보이는 겨울 숙소",
      tags: ["17층 하늘 노천탕", "스스키노", "홋카이도 조식"],
      themes: ["onsen", "station", "view"],
      points: [
        "호스이스스키노역 4번 출구에서 도보 1분, 스스키노 번화가 한복판",
        "17층 하늘 노천탕 + 안쪽 대욕장 (아침·밤 이용 가능)",
        "해산물덮밥·스프카레 홋카이도 조식 뷔페, 17층 피트니스 무료"
      ],
      tip: "객실은 심플·콤팩트한 편이에요. 침대 밑에 캐리어를 수납할 수 있어요.",
      reel: "https://www.instagram.com/reel/DhSRVS3SZLQ/",
      rank: 9
    },
    {
      num: 3,
      channel: "staypick",
      slug: "danang-sala-beach",
      name: "살라 다낭 비치 호텔",
      nameEn: "Sala Danang Beach Hotel",
      country: "베트남",
      city: "다낭",
      keyword: "다낭",
      hid: "7243073",
      ids: { coupangtravel: "jMOi3nhaUK", tripcom: "34994003", hotelscombined: "4849391" }, // #03 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/03_danang.jpg",
      images: ["images/03_danang.jpg", "images/03_danang_2.jpg", "images/03_danang_3.jpg", "images/03_danang_4.jpg"],
      desc: "미케비치 바로 앞 오션뷰 루프탑 인피니티풀, 여행객 후기 높은 휴양형 호텔",
      tags: ["인피니티풀", "미케비치", "오션뷰"],
      themes: ["infinity", "view"],
      points: [
        "미케비치 도보 2분 · 발코니 오션뷰 객실",
        "25층 루프탑 인피니티풀에서 미케비치 바다 전망",
        "스테이크·베트남 음식 조식 뷔페, 23층 스파·공항 무료 셔틀(사전 예약)"
      ],
      tip: "공항 무료 셔틀은 사전 예약이 필요해요.",
      reel: "https://www.instagram.com/reel/DhPr2XiSE0y/",
      rank: 8
    },
    {
      num: 4,
      channel: "staypick",
      slug: "busan-grand-josun",
      name: "그랜드 조선 부산",
      nameEn: "Grand Josun Busan",
      country: "한국",
      city: "부산",
      keyword: "부산",
      hid: "16933389",
      ids: { coupangtravel: "jMOi3u7lnM", tripcom: "67688375", hotelscombined: "1070194613" }, // #04 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/04_busan.jpg",
      images: ["images/04_busan.jpg", "images/04_busan_2.jpg", "images/04_busan_3.jpg", "images/04_busan_4.jpg"],
      desc: "해운대 백사장 바로 앞 5성급 호캉스, 바다와 맞닿은 듯한 사계절 인피니티풀",
      tags: ["해운대", "인피니티풀", "호캉스"],
      themes: ["infinity", "view"],
      points: [
        "해운대 해수욕장까지 도보 80m",
        "해운대 바다와 맞닿은 인피니티풀 + 사계절 온수 실내 수영장",
        "스파·사우나, 오션뷰 라운지에서 커피 한 잔"
      ],
      tip: "수영장·사우나 운영 시간과 이용 조건은 체크인 전에 확인하세요.",
      reel: "https://www.instagram.com/reel/DhPCyTuy3Aa/",
      rank: 7
    },
    {
      num: 5,
      channel: "staypick",
      slug: "tokyo-kodenmacho",
      name: "도미 인 프리미엄 도쿄 코덴마초",
      nameEn: "Dormy Inn Premium Tokyo Kodenmacho",
      country: "일본",
      city: "도쿄",
      keyword: "코덴마초",
      hid: "1273499",
      ids: { coupangtravel: "jMOi3CHmea", tripcom: "5969165", hotelscombined: "2652467" }, // #05 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/05_tokyo_kodenmacho.jpg",
      images: ["images/05_tokyo_kodenmacho.jpg", "images/05_tokyo_kodenmacho_2.jpg", "images/05_tokyo_kodenmacho_3.jpg", "images/05_tokyo_kodenmacho_4.jpg"],
      desc: "니혼바시 인근, 대욕장·사우나와 무료 야식 소바·아이스크림으로 유명한 인기 숙소",
      tags: ["대욕장·사우나", "무료 소바", "니혼바시"],
      themes: ["onsen", "station"],
      points: [
        "지하철역 3번 출구 바로 앞",
        "11층 최상층 노천탕·사우나",
        "무료 야식 라멘, 아침 해산물 뷔페"
      ],
      tip: "노천탕·사우나는 11층 최상층에 있어요. 무료 야식 라멘은 밤 시간대에 제공됩니다.",
      reel: "https://www.instagram.com/reel/DhNIcRxSJu2/",
      rank: 6
    },
    {
      num: 6,
      channel: "staypick",
      slug: "osaka-namba-candeo",
      name: "칸데오 호텔스 오사카 난바",
      nameEn: "Candeo Hotels Osaka Namba",
      country: "일본",
      city: "오사카",
      keyword: "난바",
      hid: "1899389",
      ids: { coupangtravel: "jMOi3KABqK", tripcom: "6666605", hotelscombined: "884338" }, // #06 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/06_osaka_namba.jpg",
      images: ["images/06_osaka_namba.jpg", "images/06_osaka_namba_2.jpg", "images/06_osaka_namba_3.jpg", "images/06_osaka_namba_4.jpg"],
      desc: "도톤보리 도보권, 탁 트인 최상층 스카이스파에서 야경을 즐기는 난바 스테이",
      tags: ["스카이스파", "난바", "야경"],
      themes: ["onsen", "view"],
      points: [
        "도톤보리 도보 5분 · 신사이바시·난바 한가운데",
        "17층 스카이스파 노천탕·사우나에서 오사카 야경",
        "도톤플라자 공항 리무진 정류장 바로 앞"
      ],
      tip: "밤에는 17층 스카이스파에서 오사카 야경을 보며 노천탕·사우나를 이용할 수 있어요.",
      reel: "https://www.instagram.com/reel/DhKiNYLyLvs/",
      rank: 5
    },
    {
      num: 7,
      channel: "staypick",
      slug: "daejeon-lotte-city",
      name: "롯데시티호텔 대전",
      nameEn: "Lotte City Hotel Daejeon",
      country: "한국",
      city: "대전",
      keyword: "대전",
      hid: "583508",
      ids: { coupangtravel: "jMOi3R6QU0", tripcom: "1005079", hotelscombined: "2077767" }, // #07 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/07_daejeon.jpg",
      images: ["images/07_daejeon.jpg", "images/07_daejeon_2.jpg", "images/07_daejeon_3.jpg", "images/07_daejeon_4.jpg"],
      desc: "갑천과 엑스포다리 전망이 시원한 깔끔한 시티뷰 객실, 주말 근교 호캉스 추천",
      tags: ["갑천 뷰", "호캉스", "비즈니스"],
      themes: ["view"],
      points: [
        "성심당 DCC점 도보권 · 엑스포공원·한밭수목원 인근",
        "통창 갑천 리버뷰 객실 & 욕조 완비",
        "18층 스카이뷰 조식 뷔페 + 24시간 무료 피트니스"
      ],
      tip: "성심당 DCC점이 바로 앞이라 아침 오픈런하기 편해요. 요즘 호텔에 드문 욕조도 객실에 있어요.",
      reel: "https://www.instagram.com/reel/DhJ5HOoy24f/",
      rank: 4
    },
    {
      num: 8,
      channel: "staypick",
      slug: "osaka-hinode",
      name: "오사카 히노데 호텔 닛폰바시",
      nameEn: "Hinode Hotel Nipponbashi",
      country: "일본",
      city: "오사카",
      keyword: "오사카",
      hid: "3118143",
      ids: { coupangtravel: "jMOi3ZlKb6", tripcom: "10836901", hotelscombined: "3091600" }, // #08 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/08_osaka_hinode.jpg",
      images: ["images/08_osaka_hinode.jpg", "images/08_osaka_hinode_2.jpg", "images/08_osaka_hinode_3.jpg", "images/08_osaka_hinode_4.jpg"],
      desc: "노천 대욕장과 무료 야식 라멘·아이스크림 서비스, 신세카이·난바 접근성 우수",
      tags: ["노천 대욕장", "무료 라멘", "닛폰바시"],
      themes: ["onsen", "station"],
      points: [
        "에비스초역 도보 1분 · 츠텐카쿠·신세카이 바로 옆",
        "도심 속 천연 온천 대욕장 + 무료 사우나",
        "저녁 무료 맥주·음료·야식 라멘, 알찬 조식 뷔페"
      ],
      tip: "무료 맥주·음료·야식 라멘은 저녁 시간대 혜택이에요.",
      reel: "https://www.instagram.com/reel/DhH9i1QyY5M/",
      rank: 3
    },
    {
      num: 9,
      channel: "staypick",
      slug: "tokyo-roppongi-candeo",
      name: "칸데오 호텔 도쿄 롯폰기",
      nameEn: "Candeo Hotels Tokyo Roppongi",
      country: "일본",
      city: "도쿄",
      keyword: "도쿄",
      hid: "2374770",
      ids: { coupangtravel: "jMOi36veSW", tripcom: "9148139", hotelscombined: "887912" }, // #09 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/09_tokyo_roppongi.jpg",
      images: ["images/09_tokyo_roppongi.jpg", "images/09_tokyo_roppongi_2.jpg", "images/09_tokyo_roppongi_3.jpg", "images/09_tokyo_roppongi_4.jpg"],
      desc: "롯폰기 도심 스카이스파에서 즐기는 힐링 타임, 쇼핑·야경 동선이 좋은 호텔",
      tags: ["스카이스파", "롯폰기", "시티뷰"],
      themes: ["onsen", "station", "view", "family"],
      points: [
        "롯폰기역 도보 3분 · 돈키호테 도보 5분",
        "16층 루프탑 노천탕에서 도쿄타워 야경, 사우나 무료",
        "도쿄타워뷰 객실·소파 있는 트윈룸, 조식 뷔페"
      ],
      tip: "도쿄타워가 보이는 객실은 '도쿄타워뷰' 타입이에요. 일반 객실을 고를 때 전망을 확인하세요.",
      reel: "https://www.instagram.com/reel/DhFZmd5yMPa/",
      rank: 2
    },
    {
      num: 10,
      channel: "staypick",
      slug: "fukuoka-mitsui-gion",
      name: "미쓰이 가든 호텔 후쿠오카 기온",
      nameEn: "Mitsui Garden Hotel Fukuoka Gion",
      country: "일본",
      city: "후쿠오카",
      keyword: "온천",
      hid: "5901817",
      ids: { coupangtravel: "jMOi4dSOgC", tripcom: "29772917", hotelscombined: "4690576" }, // #10 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/10_fukuoka_gion.jpg",
      images: ["images/10_fukuoka_gion.jpg"],
      desc: "하카타역 도보권, 13층 루프탑 대욕장과 마치야 디자인이 돋보이는 후쿠오카 숙소",
      tags: ["대욕장", "하카타·기온", "루프탑"],
      themes: ["onsen", "station", "view"],
      points: [
        "지하철 기온역 5번 출구 도보 5분 · 하카타역 도보 약 7분",
        "13층 루프탑 대욕장 '하카타 텐쿠노유' — 노천탕·침탕·스팀 사우나",
        "마치야 디자인 객실, 하카타 향토 메뉴 조식"
      ],
      tip: "하카타역보다 지하철 기온역 5번 출구가 도보 5분으로 더 가까워요.",
      reel: "https://www.instagram.com/reel/DhDOUGYSK0W/",
      rank: 1
    },
    {
      num: 11,
      channel: "staypick",
      slug: "okinawa-hyatt-seragaki",
      name: "하얏트 리젠시 세라가키 아일랜드 오키나와",
      nameEn: "Hyatt Regency Seragaki Island Okinawa",
      country: "일본",
      city: "오키나와",
      keyword: "오키나와",
      hid: "4984815",
      ids: { coupangtravel: "jMOi4kl3OS", tripcom: "19598723", hotelscombined: "3904060" }, // #11 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/11_okinawa.jpg",
      images: ["images/11_okinawa.jpg"],
      desc: "오키나와 온나의 세라가키 섬, 에메랄드빛 바다와 수영장·스파를 품은 휴양 리조트",
      tags: ["세라가키 섬", "오션뷰 수영장", "리조트 스파"],
      themes: ["view"],
      points: [
        "오키나와 온나의 세라가키 섬에 자리한 리조트",
        "에메랄드빛 바다를 품은 오션뷰 수영장",
        "리조트 스파"
      ],
      tip: "섬 리조트라 공항에서 이동 시간을 넉넉히 잡고, 수영장·스파 운영 시간을 확인하세요.",
      reel: "",
      rank: 13
    },
    {
      num: 12,
      channel: "staypick",
      slug: "jeju-grand-josun",
      name: "그랜드 조선 제주",
      nameEn: "Grand Josun Jeju",
      country: "한국",
      city: "제주",
      keyword: "제주",
      hid: "18875336",
      ids: { coupangtravel: "jMOi4qWmfA", tripcom: "68385630", hotelscombined: "1070245330" }, // #12 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/12_jeju.jpg",
      images: ["images/12_jeju.jpg"],
      desc: "중문 해안 절벽 위, 인피니티풀과 사우나를 갖춘 제주 5성급 호텔",
      tags: ["인피니티풀", "사우나", "중문"],
      themes: ["infinity", "view"],
      points: [
        "중문 해안 절벽 위에 자리한 제주 5성급 호텔",
        "인피니티풀",
        "사우나"
      ],
      tip: "인피니티풀·사우나 이용 시간과 이용 조건은 체크인 시 확인하세요.",
      reel: "",
      rank: 14
    },
    {
      num: 13,
      channel: "staypick",
      slug: "nhatrang-vinpearl-bay",
      name: "빈펄 리조트 앤 스파 나트랑 베이",
      nameEn: "Vinpearl Resort & Spa Nha Trang Bay",
      country: "베트남",
      city: "나트랑",
      keyword: "나트랑",
      hid: "805030",
      ids: { coupangtravel: "jMOi4xpBNQ", tripcom: "2634703", hotelscombined: "2268682" }, // #13 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/13_nhatrang.jpg",
      images: ["images/13_nhatrang.jpg"],
      desc: "혼쩨 섬 전용 해변과 야외 수영장, 빈원더스 테마파크가 가까운 나트랑 5성급 리조트",
      tags: ["전용 해변", "혼쩨 섬", "빈원더스"],
      themes: ["view"],
      points: [
        "혼쩨 섬 전용 해변",
        "야외 수영장",
        "빈원더스 테마파크 인접"
      ],
      tip: "전용 해변과 빈원더스 테마파크 일정을 함께 짜면 동선이 편해요.",
      reel: "",
      rank: 15
    },
    {
      num: 14,
      channel: "staypick",
      slug: "phuquoc-sunset-beach",
      name: "선셋 비치 리조트 앤 스파 - 비치프런트 파이럿 파이어 쇼",
      nameEn: "Sunset Beach Resort & Spa",
      country: "베트남",
      city: "푸꾸옥",
      keyword: "푸꾸옥",
      hid: "9612717",
      ids: { coupangtravel: "jMOi4EKRkO", tripcom: "47773336", hotelscombined: "6020278" }, // #14 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/14_phuquoc.jpg",
      images: ["images/14_phuquoc.jpg"],
      desc: "푸꾸옥 해변 바로 앞, 파이럿 파이어 쇼와 노을이 함께하는 비치프런트 리조트",
      tags: ["비치프런트", "파이어 쇼", "푸꾸옥 선셋"],
      themes: ["view"],
      points: [
        "푸꾸옥 해변 바로 앞 비치프런트",
        "파이럿 파이어 쇼",
        "노을이 함께하는 선셋 뷰"
      ],
      tip: "파이럿 파이어 쇼 운영 일정은 날짜마다 다를 수 있어 예약 전에 호텔에 확인하세요.",
      reel: "",
      rank: 16
    },
    {
      num: 15,
      channel: "staypick",
      slug: "bangkok-terminal21",
      name: "그랜드 센터 포인트 호텔 터미널 21",
      nameEn: "Grande Centre Point Hotel Terminal 21",
      country: "태국",
      city: "방콕",
      keyword: "방콕",
      hid: "286830",
      ids: { coupangtravel: "jMOi4Nad3Y", tripcom: "701868", hotelscombined: "640618" }, // #15 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/15_bangkok.jpg",
      images: ["images/15_bangkok.jpg"],
      desc: "터미널 21·아속역과 바로 연결되는 입지, 도심 야경이 보이는 야외 수영장을 갖춘 방콕 5성급",
      tags: ["터미널 21", "아속역", "야외 수영장"],
      themes: ["station", "view"],
      points: [
        "터미널 21·아속역과 바로 연결",
        "도심 야경이 보이는 야외 수영장",
        "방콕 5성급"
      ],
      tip: "쇼핑몰·지하철과 바로 연결돼 비 오는 날에도 이동이 편해요.",
      reel: "",
      rank: 17
    },
    {
      num: 16,
      channel: "staypick",
      slug: "taipei-midtown-richardson",
      name: "호텔 미드타운 리차드슨",
      nameEn: "Hotel Midtown Richardson",
      country: "대만",
      city: "타이베이",
      keyword: "타이베이",
      hid: "908412",
      ids: { coupangtravel: "jMOi4Ua2Ee", tripcom: "1829145", hotelscombined: "2302490" }, // #16 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/16_taipei.jpg",
      images: ["images/16_taipei.jpg"],
      desc: "시먼딩 한복판, 지하철역 도보권이라 쇼핑·먹거리 이동이 편한 타이베이 인기 호텔",
      tags: ["시먼딩", "지하철역 도보", "쇼핑"],
      themes: ["station"],
      points: [
        "시먼딩 한복판",
        "지하철역 도보권",
        "쇼핑·먹거리 이동이 편한 위치"
      ],
      tip: "시먼딩 중심이라 저녁 먹거리·쇼핑 동선이 짧아요.",
      reel: "",
      rank: 18
    },
    {
      num: 17,
      channel: "staypick",
      slug: "singapore-marina-bay-sands",
      name: "마리나 베이 샌즈",
      nameEn: "Marina Bay Sands",
      country: "싱가포르",
      city: "마리나 베이",
      keyword: "싱가포르",
      hid: "185945",
      ids: { coupangtravel: "", tripcom: "687592", hotelscombined: "334117" }, // #17 쿠팡트래블 미입점·API 미조회 → 준비중 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/17_singapore.jpg",
      images: ["images/17_singapore.jpg"],
      desc: "스카이파크 인피니티풀과 마리나 베이 야경을 한눈에 담는 싱가포르 랜드마크 호텔",
      tags: ["인피니티풀", "스카이파크", "마리나베이 야경"],
      themes: ["infinity", "view"],
      points: [
        "스카이파크 인피니티풀",
        "마리나 베이 야경",
        "싱가포르 랜드마크 호텔"
      ],
      tip: "성수기 요금 변동이 큰 랜드마크 호텔이에요. 날짜를 넣고 요금을 확인하세요.",
      reel: "",
      rank: 19
    },
    {
      num: 18,
      channel: "staypick",
      slug: "hongkong-iclub-sheungwan",
      name: "아이클럽 셩완 호텔",
      nameEn: "iclub Sheung Wan Hotel",
      country: "홍콩",
      city: "셩완",
      keyword: "홍콩",
      hid: "633676",
      ids: { coupangtravel: "jMOi42cXXo", tripcom: "968753", hotelscombined: "742163" }, // #18 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/18_hongkong.jpg",
      images: ["images/18_hongkong.jpg"],
      desc: "셩완역·소호·센트럴 도보권, 고층에선 홍콩 시티뷰와 야경을 즐기는 가성비 호텔",
      tags: ["셩완", "시티뷰", "가성비"],
      themes: ["station", "view"],
      points: [
        "셩완역·소호·센트럴 도보권",
        "고층 객실의 홍콩 시티뷰·야경",
        "가성비 호텔"
      ],
      tip: "셩완역·소호·센트럴이 도보권이라 홍콩섬 일정 짜기에 편해요.",
      reel: "",
      rank: 20
    },
    {
      num: 19,
      channel: "staypick",
      slug: "guam-dusit-thani",
      name: "두짓타니 괌 리조트",
      nameEn: "Dusit Thani Guam Resort",
      country: "괌",
      city: "투몬",
      keyword: "괌",
      hid: "870053",
      ids: { coupangtravel: "", tripcom: "2593613", hotelscombined: "2320540" }, // #19 쿠팡트래블 미입점·API 미조회 → 준비중 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/19_guam.jpg",
      images: ["images/19_guam.jpg"],
      desc: "투몬 비치 바로 앞, 오션뷰 객실과 리조트 수영장에서 괌 바다를 온종일 즐기는 5성급",
      tags: ["투몬 비치", "오션뷰", "리조트 수영장"],
      themes: ["view"],
      points: [
        "투몬 비치 바로 앞",
        "오션뷰 객실",
        "리조트 수영장"
      ],
      tip: "오션뷰 객실을 고르면 투몬 비치를 객실에서 바로 볼 수 있어요.",
      reel: "",
      rank: 21
    },
    {
      num: 20,
      channel: "staypick",
      slug: "yufuin-hoteiya",
      name: "유후인 호테이야",
      nameEn: "Yufuin Hoteiya",
      country: "일본",
      city: "유후인",
      keyword: "유후인",
      hid: "812147",
      ids: { coupangtravel: "jMOi475n1o", tripcom: "5566575", hotelscombined: "415815" }, // #20 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/20_yufuin.jpg",
      images: ["images/20_yufuin.jpg"],
      desc: "유후인 중심 도보권, 프라이빗 노천탕과 가이세키 석식으로 꼽히는 전통 료칸",
      tags: ["프라이빗 노천탕", "가이세키", "유후인 료칸"],
      themes: ["onsen"],
      points: [
        "유후인 중심 도보권",
        "프라이빗 노천탕",
        "가이세키 석식"
      ],
      tip: "프라이빗 노천탕·가이세키 석식 포함 여부는 예약 상품에 따라 다르니 예약 전에 확인하세요.",
      reel: "",
      rank: 22
    },
    {
      num: 21,
      channel: "staypick",
      slug: "beppu-amanek-yulare",
      name: "AMANEK 벳푸 YULA-RE",
      nameEn: "AMANEK Beppu YULA-RE",
      country: "일본",
      city: "벳푸",
      keyword: "벳푸",
      hid: "63430505",
      ids: { coupangtravel: "jMOi5e7PPM", tripcom: "76542612", hotelscombined: "1070329294" }, // #21 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/21_beppu_amanek.jpg",
      images: ["images/21_beppu_amanek.jpg", "images/21_beppu_amanek_2.jpg", "images/21_beppu_amanek_3.jpg", "images/21_beppu_amanek_4.jpg", "images/21_beppu_amanek_5.jpg"],
      desc: "벳푸역 도보 3분, 14층 천연온천 대욕장과 옥상 인피니티풀을 갖춘 온천 리조트",
      tags: ["14층 천연온천", "옥상 인피니티풀", "유카타 무료 대여"],
      themes: ["onsen", "station", "infinity", "view", "family"],
      points: [
        "JR 벳푸역 동쪽 출구에서 도보 3분",
        "14층 천연온천 대욕장·노천탕 (탄산수소염천, 노천탕은 원천수 흘려보내기)",
        "옥상 온수 인피니티풀·자쿠지·텐트 사우나 (수영복 지참, 무료)",
        "유카타 무료 대여, 토리텐·류큐 등 오이타 향토 메뉴 조식 뷔페"
      ],
      tip: "옥상 인피니티풀은 온천이 아닌 수영장이에요. 수영복을 꼭 챙기세요. (조식은 유료 옵션)",
      reel: "",
      rank: 11,
      isNew: true
    },
    {
      num: 22,
      channel: "staypick",
      slug: "hakone-yumoto-fujiya",
      name: "유모토 후지야 호텔",
      nameEn: "Yumoto Fujiya Hotel",
      country: "일본",
      city: "하코네",
      keyword: "하코네",
      hid: "70830",
      ids: { coupangtravel: "jMOi5njSKW", tripcom: "704279", hotelscombined: "372656" }, // #22 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
      img: "images/22_hakone_yumoto.jpg",
      images: ["images/22_hakone_yumoto.jpg", "images/22_hakone_yumoto_2.jpg", "images/22_hakone_yumoto_3.jpg", "images/22_hakone_yumoto_4.jpg", "images/22_hakone_yumoto_5.jpg"],
      desc: "하코네유모토역 도보 3분, 숲속 바위 노천탕과 히노키 노천탕을 품은 온천 호텔",
      tags: ["바위 노천탕", "히노키 노천탕", "대여 욕조 4실"],
      themes: ["onsen", "station", "family"],
      points: [
        "하코네유모토역에서 도보 3분 (도쿄역에서 신칸센 35분 + 등산철도 15분)",
        "2층 대욕장 '하야쿠모' — 숲속 바위 노천탕·히노키 노천탕 (15:00~25:00 / 5:00~10:00)",
        "약 50도 저온 사우나, 5명까지 들어가는 대여 욕조 4실(유료)",
        "일식·양식·중식 뷔페 조식 — 중화죽·딤섬"
      ],
      tip: "대여 욕조(가족탕)와 조식 뷔페는 유료 옵션이에요. 객실에 따라 창밖으로 하코네 등산열차가 지나다녀요.",
      reel: "",
      rank: 12,
      isNew: true
    },
    {
      num: 23,
      channel: "staypick",
      slug: "noboribetsu-sekisuitei",
      name: "노보리베츠 세키스이테이",
      nameEn: "Noboribetsu Sekisuitei",
      country: "일본",
      city: "노보리베츠",
      keyword: "눈탕",
      hid: "301720",
      ids: { coupangtravel: "", tripcom: "2944884", hotelscombined: "352601" }, // #23 트립닷컴 hotelId(2026-12-28 kr.trip.com 확인) · 호텔스컴바인 h352601 리다이렉트 숙소명 일치 확인 · 쿠팡트래블 미조회 → 준비중
      img: "images/23_noboribetsu.jpg",
      images: ["images/23_noboribetsu.jpg", "images/23_noboribetsu_2.jpg"],
      desc: "삿포로에서 버스로 2시간, 숲에 둘러싸인 유황천 료칸 — 7층 하늘 노천탕과 8층 통창 대욕장",
      tags: ["하늘 노천탕", "유황천", "전세탕 5실"],
      themes: ["onsen", "view"],
      points: [
        "JR 삿포로역 북쪽 출구 14:00 셔틀버스(약 2시간, 사전 예약제) · 신치토세 공항 14:30·17:00",
        "7층 하늘 노천탕 — 바위탕·히노키탕·도자기탕, 8층 대욕장 통창으로 펼쳐지는 산 풍경",
        "뿌옇고 매끈한 유황천 — 밤새 언제든 이용 가능(새벽 3시~밤 2시)",
        "5실 전세탕, 셰프가 바로 구워주는 라이브 뷔페(스테이크·해산물덮밥)"
      ],
      tip: "셔틀버스와 전세탕은 사전 예약제예요. 전세탕은 유료라 체크인 전에 확인해 보세요.",
      reel: "https://www.instagram.com/reel/DhZ_rfVS41p/",
      rank: 23,
      isNew: true,
      newLabel: "NEW · 12/26 추가"
    },
    {
      num: 24,
      channel: "staypick",
      slug: "kawaguchiko-kukuna",
      name: "더 쿠쿠나 가와구치코",
      nameEn: "THE KUKUNA",
      country: "일본",
      city: "가와구치코",
      keyword: "후지",
      hid: "267372",
      ids: { coupangtravel: "", tripcom: "1497241", hotelscombined: "372785" }, // #24 트립닷컴 hotelId(2026-12-28 kr.trip.com 확인) · 호텔스컴바인 h372785 리다이렉트 숙소명 일치 확인 · 쿠팡트래블 미조회 → 준비중
      img: "images/24_kawaguchiko.jpg",
      images: ["images/24_kawaguchiko.jpg", "images/24_kawaguchiko_2.jpg"],
      desc: "가와구치코 호수 바로 앞, 호수와 이어진 9층 하늘 노천탕에서 후지산을 바라보는 온천 리조트",
      tags: ["인피니티 노천탕", "후지산 뷰", "전 객실 테라스"],
      themes: ["onsen", "view"],
      points: [
        "가와구치코 호수 북안 — 가와구치코역 셔틀버스 약 5분(15:00~21:00, 사전 연락), 주차 무료",
        "9층 하늘 노천탕 — 호수와 이어진 인피니티 노천탕 (15:00~25:00 / 5:00~10:00)",
        "전 객실 레이크뷰·후지산 뷰·테라스, 전망관 객실은 테라스 온천 노천탕·족욕",
        "서양식 창작 요리 하프 뷔페와 셰프가 눈앞에서 굽는 철판구이(스테이크·해산물)"
      ],
      tip: "셔틀버스는 미리 연락해야 하고, 노천탕은 남녀 교대 운영이에요. 이용 시간은 현장 안내를 확인하세요.",
      reel: "https://www.instagram.com/reel/DhckcsEyFFa/",
      rank: 24,
      isNew: true,
      newLabel: "NEW · 12/27 추가"
    },
    {
      num: 25,
      channel: "trippick",
      slug: "samcheok-sol-beach",
      name: "쏠비치 삼척",
      nameEn: "Sol Beach Samcheok",
      country: "한국",
      city: "강원 삼척",
      keyword: "삼척",
      hid: "",
      ids: { coupangtravel: "jP523Ht2w8", tripcom: "", hotelscombined: "" }, // #25 트립픽 첫 숙소(2026-12-28 12:03 게시) · 쿠팡트래블 단축 링크만 확인(상품ID 10000010725728, 웃니 비서 보고 기준) → 아고다 hid·트립닷컴·호텔스컴바인 ID 미보유 → 준비중
      img: "images/hotel25_samcheok.jpg",
      images: ["images/hotel25_samcheok.jpg"],
      desc: "동해 바다 앞 겨울 실내 온수풀·야외 스파·오션뷰 리조트",
      tags: ["실내 온수풀", "야외 스파", "오션뷰"],
      themes: ["view", "family", "pool", "hocance"],
      points: [
        "동해 바다를 마주한 오션뷰 리조트 — 오션뷰·테라스 객실과 프라이빗 비치",
        "사계절 실내 워터파크 '오션플레이' — 실내존(아쿠아풀·바데풀·키즈풀 등)은 계절과 관계없이 운영",
        "야외 스파 운영 — 물놀이 시설별 운영 여부·시간·요금은 공식 안내 확인"
      ],
      tip: "오션플레이 운영 시간·요금과 야외 시설 운영 여부는 시즌·현장 상황에 따라 달라지니 방문 전 공식 안내를 확인하세요.",
      reel: "https://www.instagram.com/trippickup/reel/DhefgpbvCyC/",
      rank: 25,
      isNew: true,
      newLabel: "NEW · 12/28 추가"
    }
  ],

  /* 할인코드·이벤트 — 6개 제휴사. 실제 코드·링크는 config.js partners[key] 에서 관리 */
  deals: [
    {
      key: "agoda",
      tag: "숙소·호텔",
      promoTitle: "할인 쿠폰 & 특가",
      what: "예약 사이트에서 직접 운영하는 '할인 쿠폰 & 특가 상품' 페이지예요. 진행 중인 쿠폰과 기간 한정 특가를 여기서 확인할 수 있어요.",
      checked: "2026.12 확인"
    },
    {
      key: "tripcom",
      tag: "숙소·항공",
      promoTitle: "프로모션 & 이벤트",
      what: "트립닷컴의 특가 프로모션과 할인코드를 한데 모아 둔 공식 페이지예요. 진행 중인 이벤트가 여기에 정리돼요.",
      checked: "2026.12 확인"
    },
    {
      key: "hotelscombined",
      tag: "숙소 가격 비교",
      promoTitle: "공식 사이트",
      what: "여러 여행 사이트의 숙소 가격을 한 번에 비교하는 검색 엔진이에요. 공식 사이트에서 검색하고 가격 알리미도 설정할 수 있어요.",
      checked: "2026.12 확인"
    },
    {
      key: "coupangtravel",
      tag: "숙소·티켓·패스",
      promoTitle: "공식 사이트",
      what: "숙박(호텔·리조트·펜션)부터 티켓·패스까지 다루는 쿠팡의 여행 예약 페이지예요. 진행 중인 기획전·혜택은 페이지에서 확인하세요.",
      checked: "2026.12 확인"
    },
    {
      key: "myrealtrip",
      tag: "투어·숙소·패키지",
      promoTitle: "지금 특가",
      what: "진행 중인 특가와 라이브 혜택을 모아 둔 마이리얼트립 공식 프로모션 페이지예요.",
      checked: "2026.12 확인"
    },
    {
      key: "klook",
      tag: "투어·입장권·패스",
      promoTitle: "프로모션 · 쿠폰코드",
      what: "클룩 공식 할인코드 6종을 모아 두었어요. 코드마다 대상 상품·할인 내용·유효기간이 다르니 각 코드 아래 안내와 클룩 프로모션·쿠폰코드 페이지에서 세부 적용 조건을 확인하세요. 다른 쿠폰코드와 특가 상품도 그 페이지에서 볼 수 있어요.",
      checked: "2026.12 확인"
    }
  ],

  /* 투어·패스 — 지역별 인기 투어·교통패스·eSIM '자리'.
     links 는 제휴 링크가 생기면 채우는 칸입니다. 비어 있으면 '준비중'으로 표시됩니다.
     [2026-12-26 반영]
     · klook: 파일 3-1의 슬롯별 링크. 확인된 상품 직접 링크 3개(tokyo-subway·osaka-pass·fukuoka-pass)는 실제 상품 페이지 확인분 [확인],
       나머지 12개는 검색 URL 형식만 검증된 링크 [미확인](검색어는 파일의 예시 그대로이며 개별 검색 결과 수는 미확인).
     · myrealtrip: 개별 상품 단축 링크 발급 전까지 투어·티켓 카테고리 공통 단축 링크(https://myrealt.rip/1LTAld1) [확인]로 1차 연결.
       수동 utm 파라미터는 집계되지 않아 myrealt.rip 단축 링크만 사용합니다. */
  tours: [
    { id: "tokyo-subway", region: "일본", area: "도쿄", kind: "교통패스", title: "도쿄 지하철 패스", blurb: "도쿄 메트로·도에이 지하철을 자유롭게 오갈 때 쓰는 교통 패스 자리예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/activity/1552-subway-ticket-tokyo/?aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "japan-esim", region: "일본", area: "일본 전역", kind: "eSIM", title: "일본 데이터 eSIM", blurb: "도착하자마자 쓸 수 있는 일본 데이터 eSIM 자리예요. 공항 유심 교환 없이 바로 개통해요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=일본 eSIM&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "osaka-pass", region: "일본", area: "오사카", kind: "교통패스", title: "오사카 시내 교통·관광 패스", blurb: "오사카 지하철과 주요 관광지 입장을 묶어 쓰는 패스 자리예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/activity/82312-amazing-pass-osaka/?aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "kyoto-nara-bus", region: "일본", area: "교토·나라", kind: "투어·입장권", title: "교토·나라 버스 투어", blurb: "하루에 교토와 나라 명소를 도는 버스 투어 자리예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=교토 나라 버스&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "fukuoka-pass", region: "일본", area: "후쿠오카", kind: "교통패스", title: "후쿠오카 시내 교통 패스", blurb: "후쿠오카 시내 지하철·버스를 묶어 쓰는 교통 패스 자리예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/activity/94833-fukuoka-tourist-city-pass/?aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "okinawa-island", region: "일본", area: "오키나와", kind: "투어·입장권", title: "오키나와 아일랜드 투어", blurb: "오키나와 바다를 하루 둘러보는 섬 투어 자리예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=오키나와 투어&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "hokkaido-winter", region: "일본", area: "삿포로·홋카이도", kind: "투어·입장권", title: "홋카이도 겨울 투어", blurb: "삿포로·홋카이도 겨울 명소를 도는 투어 자리예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=홋카이도 투어&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "hakone-freepass", region: "일본", area: "하코네", kind: "교통패스", title: "하코네 프리패스", blurb: "신주쿠 왕복과 하코네 등산철도·케이블카 등을 묶은 교통 패스 자리예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=하코네 프리패스&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "danang-bana", region: "동남아", area: "다낭·호이안", kind: "투어·입장권", title: "바나힐·골든브리지 투어", blurb: "다낭 여행의 대표 코스, 바나힐과 골든브리지 투어 자리예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=다낭 바나힐&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "nhatrang-hopper", region: "동남아", area: "나트랑·푸꾸옥", kind: "투어·입장권", title: "아일랜드 호핑 투어", blurb: "섬을 돌며 스노클링·해변을 즐기는 호핑 투어 자리예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=나트랑 호핑투어&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "bangkok-tour", region: "동남아", area: "방콕", kind: "투어·입장권", title: "방콕 근교·수상시장 투어", blurb: "방콕 근교와 수상시장을 도는 반일·일일 투어 자리예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=방콕 투어&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "greater-china-esim", region: "중화권", area: "타이베이·홍콩·싱가포르", kind: "eSIM", title: "중화권 데이터 eSIM", blurb: "타이베이·홍콩·싱가포르 여행에 쓰는 데이터 eSIM 자리예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=중국 eSIM&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "singapore-attraction", region: "중화권", area: "싱가포르", kind: "투어·입장권", title: "싱가포르 인기 명소 입장권", blurb: "싱가포르의 인기 명소 입장권을 모아 둔 자리예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=싱가포르 입장권&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "korea-citypass", region: "한국", area: "부산·제주·대전", kind: "투어·입장권", title: "국내 시티투어·입장권", blurb: "부산·제주·대전 여행에 붙이는 시티투어와 입장권 자리예요.", partners: ["myrealtrip", "klook"], links: { myrealtrip: "https://myrealt.rip/1LTAld1", klook: "https://www.klook.com/ko/search/result/?query=서울 패스&aid=32838" } },
    { id: "guam-island", region: "괌", area: "투몬", kind: "투어·입장권", title: "괌 아일랜드 투어", blurb: "괌 바다와 명소를 하루에 도는 아일랜드 투어 자리예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=괌 투어&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } }
  ],

  /* 여행 준비물 — 쿠팡 파트너스 추천템 8종 (2026-12-26 반영).
     link: 쿠팡 파트너스 공식 API로 발급·302 검증한 단축 링크(link.coupang.com/a/..., lptag=AF7333803) [확인].
     config.js coupangPartners.enabled = true 와 함께 '쿠팡에서 보기' 버튼이 켜집니다. 가격·평점은 표시하지 않습니다. */
  gear: [
    { id: "carry-on", icon: "🧳", name: "캐리어", blurb: "기내 반입·위탁 크기를 먼저 정하고, 가벼운 소재·확장형 여부를 확인하세요.", link: "https://link.coupang.com/a/jMOjbxyXM4" },
    { id: "compression-pouch", icon: "👜", name: "압축 파우치", blurb: "패딩·니트처럼 부피 큰 겨울 옷을 줄여 줄여 담을 때 쓰는 자리예요.", link: "https://link.coupang.com/a/jMOjbB1ocK" },
    { id: "adapter", icon: "🔌", name: "멀티어댑터", blurb: "일본은 100V·A형 플러그예요. 베트남·태국도 A형 플러그를 같이 써요.", link: "https://link.coupang.com/a/jMOjbHmfeK" },
    { id: "walking-shoes", icon: "👟", name: "워킹화", blurb: "여행은 하루 종일 걷는 일이 많아요. 쿠션 좋은 신발을 챙기세요.", link: "https://link.coupang.com/a/jMOjbOSuI0" },
    { id: "neck-pillow", icon: "💤", name: "목베개", blurb: "장거리 비행·기차에서 목을 받쳐 줄 목베개 자리예요.", link: "https://link.coupang.com/a/jMOjbTT7oO" },
    { id: "power-bank", icon: "🔋", name: "보조배터리", blurb: "기내 반입은 휴대만 가능해요. 용량(Wh) 표시를 확인하세요.", link: "https://link.coupang.com/a/jMOjbZwzyS" },
    { id: "toiletry-bag", icon: "🧴", name: "여행용 세면 파우치", blurb: "호텔 어메니티가 적은 숙소에 대비해 작게 나눠 담을 파우치 자리예요.", link: "https://link.coupang.com/a/jMOjb4SDbo" },
    { id: "umbrella", icon: "☂️", name: "접이식 우산", blurb: "가방에 쏙 들어가는 초경량 접이식 우산 자리예요.", link: "https://link.coupang.com/a/jMOjcaEr4C" }
  ]
};
