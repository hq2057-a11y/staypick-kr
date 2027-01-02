/* ============================================================
   StayPick (스테이픽) — 콘텐츠 데이터
   ------------------------------------------------------------
   · hotels : 숙소 47곳 (#01 ~ #47). #21·#22는 2026-12-25 추가분, #23·#24는 2026-12-28 추가분, #25~#29는 2026-12-29 추가분, #30~#34는 2026-12-30 추가분, #35~#39는 2026-12-31 추가분, #40~#43은 2027-01-01 추가분, #44~#47은 2027-01-02 추가분.
   · img / images : 대표 사진(img, 첫 장) + 갤러리 사진 배열(images, 첫 장 = img).
                    2장 이상이면 카드 캐러셀·상세 썸네일 갤러리로 표시됩니다.
   · deals  : 할인코드·이벤트 6개 제휴사 (링크·코드는 config.js)
   · tours  : 투어·교통패스·eSIM 자리 (마이리얼트립·클룩 연동 구조)
   · gear   : 여행 준비물 32종 · 8개 분류(품목별 4종 다중 상품 · 실제 상품 사진) (쿠팡 파트너스 제휴 링크 연결)
   ------------------------------------------------------------
   [데이터 원칙]
   · 확인되지 않은 가격·평점·후기 수·할인코드는 쓰지 않습니다.
   · '최저가' 표현은 쓰지 않습니다.
   · 아고다 링크는 hid 로 자동 생성됩니다 (config.js partners.agoda).
   · themes 값: onsen | station | family | view | infinity
   · rank: 스테이픽이 소개한 순서 (인기순 정렬 = 이 순서)
   ============================================================ */
window.STAYPICK_DATA = {
  themes: [
    { id: "all", label: "전체" },
    { id: "onsen", label: "온천·노천탕" },
    { id: "station", label: "역 도보권" },
    { id: "family", label: "가족" },
    { id: "view", label: "뷰맛집" },
    { id: "infinity", label: "인피니티풀" }
  ],

  hotels: [
    {
      num: 1,
      slug: "kyoto-onyado-nono",
      name: "온야도 노노 교토 시치조",
      nameEn: "Onyado Nono Kyoto Shichijo",
      country: "일본",
      city: "교토",
      keyword: "교토",
      hid: "11105749",
      ids: { coupangtravel: "jMOi29a4Hs", tripcom: "52661643", hotelscombined: "7185973", yeogi: "https://3ha.in/r/1200672", nol: "" }, // #01 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "sapporo-granbell",
      name: "그랑벨 호텔 스스키노",
      nameEn: "Granbell Hotel Susukino",
      country: "일본",
      city: "삿포로",
      keyword: "삿포로",
      hid: "23540058",
      ids: { coupangtravel: "jMOi3gu7DU", tripcom: "77274627", hotelscombined: "7580935", yeogi: "https://3ha.in/r/1200683", nol: "" }, // #02 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "danang-sala-beach",
      name: "살라 다낭 비치 호텔",
      nameEn: "Sala Danang Beach Hotel",
      country: "베트남",
      city: "다낭",
      keyword: "다낭",
      hid: "7243073",
      ids: { coupangtravel: "jMOi3nhaUK", tripcom: "34994003", hotelscombined: "4849391", yeogi: "https://3ha.in/r/1200701", nol: "" }, // #03 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "busan-grand-josun",
      name: "그랜드 조선 부산",
      nameEn: "Grand Josun Busan",
      country: "한국",
      city: "부산",
      keyword: "부산",
      hid: "16933389",
      ids: { coupangtravel: "jMOi3u7lnM", tripcom: "67688375", hotelscombined: "1070194613", yeogi: "https://3ha.in/r/1200655", nol: "https://nolmate.com/n/WYldjL" }, // #04 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "tokyo-kodenmacho",
      name: "도미 인 프리미엄 도쿄 코덴마초",
      nameEn: "Dormy Inn Premium Tokyo Kodenmacho",
      country: "일본",
      city: "도쿄",
      keyword: "코덴마초",
      hid: "1273499",
      ids: { coupangtravel: "jMOi3CHmea", tripcom: "5969165", hotelscombined: "2652467", yeogi: "https://3ha.in/r/1200710", nol: "" }, // #05 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "osaka-namba-candeo",
      name: "칸데오 호텔스 오사카 난바",
      nameEn: "Candeo Hotels Osaka Namba",
      country: "일본",
      city: "오사카",
      keyword: "난바",
      hid: "1899389",
      ids: { coupangtravel: "jMOi3KABqK", tripcom: "6666605", hotelscombined: "884338", yeogi: "https://3ha.in/r/1200717", nol: "" }, // #06 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "daejeon-lotte-city",
      name: "롯데시티호텔 대전",
      nameEn: "Lotte City Hotel Daejeon",
      country: "한국",
      city: "대전",
      keyword: "대전",
      hid: "583508",
      ids: { coupangtravel: "jMOi3R6QU0", tripcom: "1005079", hotelscombined: "2077767", yeogi: "https://3ha.in/r/1200640", nol: "https://nolmate.com/n/3NH2qB" }, // #07 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "osaka-hinode",
      name: "오사카 히노데 호텔 닛폰바시",
      nameEn: "Hinode Hotel Nipponbashi",
      country: "일본",
      city: "오사카",
      keyword: "오사카",
      hid: "3118143",
      ids: { coupangtravel: "jMOi3ZlKb6", tripcom: "10836901", hotelscombined: "3091600", yeogi: "", nol: "" }, // #08 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "tokyo-roppongi-candeo",
      name: "칸데오 호텔 도쿄 롯폰기",
      nameEn: "Candeo Hotels Tokyo Roppongi",
      country: "일본",
      city: "도쿄",
      keyword: "도쿄",
      hid: "2374770",
      ids: { coupangtravel: "jMOi36veSW", tripcom: "9148139", hotelscombined: "887912", yeogi: "", nol: "" }, // #09 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "fukuoka-mitsui-gion",
      name: "미쓰이 가든 호텔 후쿠오카 기온",
      nameEn: "Mitsui Garden Hotel Fukuoka Gion",
      country: "일본",
      city: "후쿠오카",
      keyword: "온천",
      hid: "5901817",
      ids: { coupangtravel: "jMOi4dSOgC", tripcom: "29772917", hotelscombined: "4690576", yeogi: "https://3ha.in/r/1200731", nol: "" }, // #10 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "okinawa-hyatt-seragaki",
      name: "하얏트 리젠시 세라가키 아일랜드 오키나와",
      nameEn: "Hyatt Regency Seragaki Island Okinawa",
      country: "일본",
      city: "오키나와",
      keyword: "오키나와",
      hid: "4984815",
      ids: { coupangtravel: "jMOi4kl3OS", tripcom: "19598723", hotelscombined: "3904060", yeogi: "", nol: "" }, // #11 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "jeju-grand-josun",
      name: "그랜드 조선 제주",
      nameEn: "Grand Josun Jeju",
      country: "한국",
      city: "제주",
      keyword: "제주",
      hid: "18875336",
      ids: { coupangtravel: "jMOi4qWmfA", tripcom: "68385630", hotelscombined: "1070245330", yeogi: "https://3ha.in/r/1200663", nol: "" }, // #12 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "nhatrang-vinpearl-bay",
      name: "빈펄 리조트 앤 스파 나트랑 베이",
      nameEn: "Vinpearl Resort & Spa Nha Trang Bay",
      country: "베트남",
      city: "나트랑",
      keyword: "나트랑",
      hid: "805030",
      ids: { coupangtravel: "jMOi4xpBNQ", tripcom: "2634703", hotelscombined: "2268682", yeogi: "https://3ha.in/r/1200756", nol: "" }, // #13 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "phuquoc-sunset-beach",
      name: "선셋 비치 리조트 앤 스파 - 비치프런트 파이럿 파이어 쇼",
      nameEn: "Sunset Beach Resort & Spa",
      country: "베트남",
      city: "푸꾸옥",
      keyword: "푸꾸옥",
      hid: "9612717",
      ids: { coupangtravel: "jMOi4EKRkO", tripcom: "47773336", hotelscombined: "6020278", yeogi: "", nol: "" }, // #14 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "bangkok-terminal21",
      name: "그랜드 센터 포인트 호텔 터미널 21",
      nameEn: "Grande Centre Point Hotel Terminal 21",
      country: "태국",
      city: "방콕",
      keyword: "방콕",
      hid: "286830",
      ids: { coupangtravel: "jMOi4Nad3Y", tripcom: "701868", hotelscombined: "640618", yeogi: "", nol: "" }, // #15 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "taipei-midtown-richardson",
      name: "호텔 미드타운 리차드슨",
      nameEn: "Hotel Midtown Richardson",
      country: "대만",
      city: "타이베이",
      keyword: "타이베이",
      hid: "908412",
      ids: { coupangtravel: "jMOi4Ua2Ee", tripcom: "1829145", hotelscombined: "2302490", yeogi: "https://3ha.in/r/1200780", nol: "" }, // #16 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "singapore-marina-bay-sands",
      name: "마리나 베이 샌즈",
      nameEn: "Marina Bay Sands",
      country: "싱가포르",
      city: "마리나 베이",
      keyword: "싱가포르",
      hid: "185945",
      ids: { coupangtravel: "", tripcom: "687592", hotelscombined: "334117", yeogi: "https://3ha.in/r/1200762", nol: "" }, // #17 쿠팡트래블 미입점·API 미조회 → 준비중 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "hongkong-iclub-sheungwan",
      name: "아이클럽 셩완 호텔",
      nameEn: "iclub Sheung Wan Hotel",
      country: "홍콩",
      city: "셩완",
      keyword: "홍콩",
      hid: "633676",
      ids: { coupangtravel: "jMOi42cXXo", tripcom: "968753", hotelscombined: "742163", yeogi: "", nol: "" }, // #18 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "guam-dusit-thani",
      name: "두짓타니 괌 리조트",
      nameEn: "Dusit Thani Guam Resort",
      country: "괌",
      city: "투몬",
      keyword: "괌",
      hid: "870053",
      ids: { coupangtravel: "", tripcom: "2593613", hotelscombined: "2320540", yeogi: "https://3ha.in/r/1200768", nol: "" }, // #19 쿠팡트래블 미입점·API 미조회 → 준비중 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "yufuin-hoteiya",
      name: "유후인 호테이야",
      nameEn: "Yufuin Hoteiya",
      country: "일본",
      city: "유후인",
      keyword: "유후인",
      hid: "812147",
      ids: { coupangtravel: "jMOi475n1o", tripcom: "5566575", hotelscombined: "415815", yeogi: "", nol: "" }, // #20 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "beppu-amanek-yulare",
      name: "AMANEK 벳푸 YULA-RE",
      nameEn: "AMANEK Beppu YULA-RE",
      country: "일본",
      city: "벳푸",
      keyword: "벳푸",
      hid: "63430505",
      ids: { coupangtravel: "jMOi5e7PPM", tripcom: "76542612", hotelscombined: "1070329294", yeogi: "https://3ha.in/r/1200750", nol: "" }, // #21 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "hakone-yumoto-fujiya",
      name: "유모토 후지야 호텔",
      nameEn: "Yumoto Fujiya Hotel",
      country: "일본",
      city: "하코네",
      keyword: "하코네",
      hid: "70830",
      ids: { coupangtravel: "jMOi5njSKW", tripcom: "704279", hotelscombined: "372656", yeogi: "", nol: "" }, // #22 쿠팡트래블 숙소 제휴 링크 · 트립닷컴 hotelId 검증(2026-12-27)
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
      slug: "hakuba-alps-hotel",
      name: "디 알프스 호텔 하쿠바",
      nameEn: "THE ALPS HOTEL HAKUBA",
      country: "일본",
      city: "하쿠바",
      keyword: "하쿠바",
      hid: "81231179",
      ids: { coupangtravel: "jRTocKkOOa", tripcom: "134500419", hotelscombined: "352480", yeogi: "", nol: "" }, // #23 쿠팡트래블 숙소 제휴 링크(트윈룸·상품 10000011601284) · 2026-12-29 파트너스 Open API 발급·상품페이지명 'THE ALPS HOTEL HAKUBA' 확인 · 트립닷컴 hotelId 검증(2026-12-28) · 호텔스컴바인 h352480(구 '하쿠바 알프스 호텔' 리스팅명, 동일 주소·설명 '더 알프스 호텔 하쿠바') 검증(2026-12-28)
      img: "images/23_hakuba_alps.jpg",
      images: ["images/23_hakuba_alps.jpg"],
      desc: "스키장 직결(스키인·아웃), 눈밭 연중 온수 야외풀·어스백 사우나·갈색 천연온천을 갖춘 2026년 12월 리뉴얼 신상 숙소",
      tags: ["스키장 직결", "연중 온수 야외풀", "천연온천"],
      themes: ["onsen", "view", "family"],
      points: [
        "하쿠바 노리쿠라 온천 스키장 직결 — 스키인·아웃 (하쿠바 코르티나와 공통 리프트권, 두 곳 합쳐 30코스·15리프트)",
        "노리쿠라 온천 — 갈색 나트륨-탄산수소염천, 투숙객 무료 (체크인 전·후 이용 가능)",
        "눈밭 연중 온수 야외 수영장·자쿠지, 돔형(어스백) 사우나",
        "2026년 12월 15일 그랜드 오픈, 159실 · 조식 뷔페 07:00~10:00 (성인 JPY 4,400, 유료)"
      ],
      tip: "체크인 15:00~22:00 · 체크아웃 10:00이에요. 조식 뷔페는 유료이고, 스키 성수기 요금은 날짜에 따라 크게 달라져요.",
      reel: "https://www.instagram.com/reel/DhefkxDyXx9/",
      rank: 12.5
    },
    {
      num: 24,
      slug: "tongyeong-stanford",
      name: "스탠포드 호텔 앤 리조트 통영",
      nameEn: "Stanford Hotel & Resort Tongyeong",
      country: "한국",
      city: "통영",
      keyword: "통영",
      hid: "2624908",
      ids: { coupangtravel: "jRTocRRjdl", tripcom: "10560309", hotelscombined: "3325060", yeogi: "https://3ha.in/r/1200667", nol: "https://nolmate.com/n/Pwm0T1" }, // #24 쿠팡트래블 숙소 제휴 링크(슈페리어 랜덤배정 오션뷰·상품 10000002654045) · 2026-12-29 파트너스 Open API 발급·상품페이지명 '통영 스탠포드 호텔앤리조트' 확인 · 트립닷컴 hotelId 검증(2026-12-28) · 호텔스컴바인 h3325060 검증(2026-12-28)
      img: "images/24_tongyeong_stanford.jpg",
      images: ["images/24_tongyeong_stanford.jpg"],
      desc: "한려수도 오션뷰 객실과 바다 보이는 해수 사우나를 갖춘 통영 도남관광단지 리조트형 호텔",
      tags: ["오션뷰", "해수 사우나", "수륙해안 산책로"],
      themes: ["view", "family", "infinity"],
      points: [
        "통영 도남관광단지 해안가 — 19층 건물, 오션뷰 객실에서 한려수도·섬 전망",
        "지하 1층 해수 사우나 — 통유리 너머 바다 전망 (07:00~21:00, 투숙객 할인)",
        "19층 루프탑 인피니티풀 '몰디브' — 12월 1일~4월 23일 동계 휴장",
        "1층 카페 스탠포드 조식 뷔페 (07:00~10:00) · 호텔 지하로 수륙해안 산책로 연결"
      ],
      tip: "겨울(12/1~4/23)에는 19층 인피니티풀이 쉬어요. 대신 지하 해수 사우나에서 바다를 보며 온탕을 즐겨 보세요. 통영 시내와는 차로 10분 남짓 떨어져 있어요.",
      reel: "https://www.instagram.com/reel/DhfJGGgycRL/",
      rank: 12.6
    },
    {
      num: 25,
      slug: "gyeongju-sonocalm",
      name: "소노캄 경주",
      nameEn: "Sono Calm Gyeongju",
      country: "한국",
      city: "경주",
      keyword: "호수, 경주",
      hid: "408401",
      ids: { coupangtravel: "jSwJc8Y9sa", tripcom: "3727063", hotelscombined: "600606", yeogi: "https://3ha.in/r/1204639", nol: "https://nolmate.com/n/lFJcbS" }, // #25 쿠팡트래블 숙소 제휴 링크(디럭스 스위트A·상품 10000002416040, 2026-12-29 파트너스 Open API 발급·상품페이지명 '소노캄 경주' 확인) · 트립닷컴 hotelId 3727063 검증(2026-12-29) · 호텔스컴바인 h600606 검증(2026-12-29) · 여기어때 단축링크 1204639→yeogi 6577 '소노캄 경주' 확인(2026-12-29) · NOL mate 확보분(2026-12-29)
      img: "images/25_gyeongju_sonocalm.jpg",
      images: ["images/25_gyeongju_sonocalm.jpg"],
      desc: "1,700억 투입 5성급 리뉴얼 리조트, 지하 680m 천연 온천수·보문호 뷰 야외 온천풀",
      tags: ["천연 온천수", "보문호 야외 온천풀", "5성급 리뉴얼"],
      themes: ["onsen", "infinity", "view", "family"],
      points: [
        "소노벨 경주가 1,700억 원을 들여 리뉴얼한 5성급 리조트 — 2025년 9월 소노캄 경주로 재개관 (417실)",
        "지하 680m 약알칼리성 천연 온천수 — 웰니스 풀앤스파(실내외 수영장·야외 인피니티 풀)와 온천 사우나",
        "보문관광단지 보문호 바로 앞 — 보문호 뷰 객실과 보문호를 바라보는 야외 온천풀",
        "조식은 지하 1층 셰프스 키친 담음 뷔페 (07:00~10:00)"
      ],
      tip: "풀앤스파와 온천 사우나는 유료 시설이에요. 보문호 산책로와 보문관광단지가 바로 앞이라 저녁 산책하기 좋아요.",
      reel: "https://www.instagram.com/reel/Dhht8ohyDRz/",
      rank: 12.7
    },
    {
      num: 26,
      slug: "shikotsu-kohakunosho",
      name: "시코쓰호 츠루가 별장 고하쿠노쇼",
      nameEn: "Shikotsu Lake Tsuruga Villa Kohaku no Sho",
      country: "일본",
      city: "지토세",
      keyword: "시코쓰호",
      hid: "90771412",
      ids: { coupangtravel: "", tripcom: "133686865", hotelscombined: "", yeogi: "https://3ha.in/r/1204651", nol: "" }, // #26 트립닷컴 hotelId 133686865(Lake Shikotsu Tsuruga Bessou Kohaku no sho, 치토세) 검증(2026-12-29) · 여기어때 단축링크 1204651→yeogi 4002880 '레이크 시코쓰 쓰루가 별장 고하쿠노쇼' 확인(2026-12-29) · 쿠팡트래블·호텔스컴바인 미입점(검색 0건)
      img: "images/26_shikotsu_kohakunosho.jpg",
      images: ["images/26_shikotsu_kohakunosho.jpg"],
      desc: "2026년 8월 개관 24실 프라이빗 신상 온천 리조트, 전 객실 온천 내욕조·빙도축제 도보 약 250m",
      tags: ["전 객실 온천 내욕조", "24실 프라이빗", "2026년 8월 개관"],
      themes: ["onsen", "view", "family"],
      points: [
        "2026년 8월 10일 개관 — 시코쓰호 온천의 24실 프라이빗 리조트 (전 객실 온천 내욕조, 최소 51㎡)",
        "대욕장 없이 모든 객실에 온천 욕조 — 시코쓰호 온천 탄산수소염천('미인의 탕'), 자매관 '미즈노우타' 대욕장 이용 가능",
        "발효·숙성 가이세키 석식 '기쇼쿠', 일식 하프뷔페 조식",
        "신치토세 공항에서 차로 약 40분 — 공항·JR 지토세역 무료 송영버스 운행(3일 전 19시까지 사전 예약)"
      ],
      tip: "대욕장이 없어 온천은 객실 욕조에서 즐겨요. 무료 송영버스는 이용 3일 전 오후 7시까지 미리 예약해야 해요.",
      reel: "https://www.instagram.com/reel/DhhE_9iSbK7/",
      rank: 12.8
    },
    {
      num: 27,
      slug: "jeju-hiddencliff",
      name: "히든클리프 호텔&네이처",
      nameEn: "Hidden Cliff Hotel & Nature",
      country: "한국",
      city: "서귀포",
      keyword: "서귀포",
      hid: "1199068",
      ids: { coupangtravel: "jSaKjaXkku", tripcom: "5227006", hotelscombined: "2657251", yeogi: "https://3ha.in/r/1206613", nol: "" }, // #27 쿠팡트래블 숙소 제휴 링크(디럭스 트윈·상품 10000011405625, 2026-12-29 상품페이지명 '히든 클리프 호텔&네이쳐' 확인) · 트립닷컴 hotelId 5227006 검증(2026-12-29) · 호텔스컴바인 h2657251 검증(2026-12-29) · 아고다 hid 1199068(2026-12-29 확인) · 여기어때 단축링크 1206613→yeogi 9888 '히든 클리프 호텔 & 네이쳐' 확인(2026-12-30)
      img: "images/27_jeju_hiddencliff.jpg",
      images: ["images/27_jeju_hiddencliff.jpg"],
      desc: "국내 최대 47m 사계절 온수 인피니티 풀과 180만 년 원시림·폭포를 품은 절벽 위 호텔",
      tags: ["47m 인피니티풀", "사계절 온수풀", "원시림·폭포"],
      themes: ["infinity", "view", "family"],
      points: [
        "계곡 절벽 위 국내 최대 47m 사계절 온수 인피니티 풀 — 180만 년 원시림과 폭포, 바다를 내려다보는 뷰",
        "180만 년 원시림을 걷는 '히든 트레일' 산책로와 루프탑 바 '비욘드'",
        "객실 250실 전 객실 발코니 — 중문관광단지까지 차로 5분, 제주공항에서 약 45분",
        "레스토랑 3곳(파노라마 뷔페·비욘드 이탈리안·치치 델리&카페)과 키즈 플레이룸(09:00~21:00)"
      ],
      tip: "인피니티 풀은 유료 시설이고 조식도 별도 요금이에요. 색달해변이 1.4km 거리라 중문관광단지와 함께 묶기 좋아요.",
      reel: "https://www.instagram.com/trippickup/reel/Dhh0gN9Aq32/",
      rank: 12.9
    },
    {
      num: 28,
      slug: "cheongsong-sonobelle",
      name: "소노벨 청송",
      nameEn: "Sono Belle Cheongsong",
      country: "한국",
      city: "청송",
      keyword: "청송",
      hid: "13447792",
      ids: { coupangtravel: "jRLxa5mrv2", tripcom: "14222658", hotelscombined: "4670353", yeogi: "https://3ha.in/r/1206617", nol: "" }, // #28 쿠팡트래블 숙소 제휴 링크(패밀리·상품 10000002653759, 2026-12-29 상품페이지명 '소노벨 청송' 확인) · 트립닷컴 hotelId 14222658 검증(2026-12-29) · 호텔스컴바인 h4670353 검증(2026-12-29) · 아고다 hid 13447792(2026-12-29 확인) · 여기어때 단축링크 1206617→yeogi 46348 '소노벨 청송' 확인(2026-12-30)
      img: "images/28_cheongsong_sonobelle.jpg",
      images: ["images/28_cheongsong_sonobelle.jpg"],
      desc: "지하 1,000m 천연 온천수 솔샘온천, 히노끼 노천탕·통유리 숲뷰 실내탕과 주왕산 파크뷰",
      tags: ["솔샘온천", "히노끼 노천탕", "주왕산 파크뷰"],
      themes: ["onsen", "view", "family"],
      points: [
        "지하 1,000m 천연 온천수 '솔샘온천' — 행정안전부 '겨울철 찾기 좋은 온천 6선' 선정",
        "히노끼 노천탕과 통유리 숲뷰 실내탕·사우나 (별도 요금)",
        "주왕산 국립공원 자락 — 주왕산 파크뷰 객실, 대전사·주산지 관광과 가깝다",
        "패밀리·스위트 중심 308실 리조트, 조식 뷔페 '수달래' (07:00~10:30)"
      ],
      tip: "솔샘온천과 사우나는 숙박객도 별도 요금이에요. 2027년 3월 15~19일에는 솔샘온천이 휴장한다고 안내돼 있어요.",
      reel: "https://www.instagram.com/trippickup/reel/DhhEFdcAw0r/",
      rank: 13.0
    },
    {
      num: 29,
      slug: "yangpyeong-bloomvista",
      name: "블룸비스타",
      nameEn: "Bloomvista",
      country: "한국",
      city: "양평",
      keyword: "양평",
      hid: "23098051",
      ids: { coupangtravel: "jQwEEUUkxw", tripcom: "8580755", hotelscombined: "2219483", yeogi: "https://3ha.in/r/1206623", nol: "" }, // #29 쿠팡트래블 숙소 제휴 링크(스탠다드 더블·상품 10000002651339, 2026-12-29 상품페이지명 '블룸비스타호텔앤컨퍼런스' 확인) · 트립닷컴 hotelId 8580755 검증(2026-12-29) · 호텔스컴바인 h2219483 검증(2026-12-29) · 아고다 hid 23098051(2026-12-29 확인) · 여기어때 단축링크 1206623→yeogi 6833 '블룸비스타호텔앤컨퍼런스' 확인(2026-12-30)
      img: "images/29_yangpyeong_bloomvista.jpg",
      images: ["images/29_yangpyeong_bloomvista.jpg"],
      desc: "남한강 뷰 스카이라운지 조식, 사우나, 야간 수변공원을 갖춘 근교 호캉스 호텔",
      tags: ["남한강 뷰", "스카이라운지 조식", "수변공원"],
      themes: ["view", "family"],
      points: [
        "남한강이 내려다보이는 스카이라운지에서 즐기는 조식 뷔페 (07:00~09:30)",
        "사우나·피트니스 센터·농구장·키즈 클럽을 갖춘 290실 호텔",
        "밤에는 조명이 켜지는 수변공원 산책, 양평역·터미널 순환 셔틀버스 운행",
        "서울에서 차로 1시간 남짓 — 두물머리·용문사·양평 맛집과 가깝다"
      ],
      tip: "스카이라운지는 2026년 12월 30일~2027년 1월 17일 임시 운영 중단 안내가 있어요. 사우나는 별도 요금이에요.",
      reel: "https://www.instagram.com/trippickup/reel/Dhgj0Lzv55N/",
      rank: 13.1
    },
    {
      num: 30,
      slug: "geoje-samsung-hotel",
      name: "거제 삼성호텔",
      nameEn: "Samsung Hotel Geoje",
      country: "한국",
      city: "거제",
      keyword: "욕조, 거제",
      hid: "1030433",
      ids: { coupangtravel: "jUbNBGMG9k", tripcom: "3793689", hotelscombined: "408079", yeogi: "https://3ha.in/r/1213133", nol: "" }, // #30 쿠팡트래블 숙소 제휴 링크(스탠다드·상품 10000002651369, 2026-12-30 파트너스 Open API 발급·상품페이지명 '거제 삼성호텔' 확인) · 트립닷컴 hotelId 3793689 '거제삼성호텔' 검증(2026-12-30) · 호텔스컴바인 h408079 '거제삼성호텔' 검증(2026-12-30) · 아고다 hid 1030433(2026-12-30 확인) · 여기어때 단축링크 1213133→yeogi 6757 '거제 삼성호텔' 확인(2026-12-30)
      img: "images/30_geoje_samsung.jpg",
      images: ["images/30_geoje_samsung.jpg"],
      desc: "객실 욕조 창밖이 그대로 거제 바다, 20m 실내 수영장과 사우나·피트니스를 갖춘 하버뷰 호텔",
      tags: ["욕조 오션뷰", "20m 실내 수영장", "사우나 무료"],
      themes: ["view", "family"],
      points: [
        "장평동 바다를 앞에 둔 166실 4성급 호텔 — 하버뷰 객실 욕조에서 거제 바다가 그대로 보임",
        "본관 1층 20m·3레인 실내 수영장 (06:00~21:30, 매월 셋째 수요일 휴장) · 사우나 (06:00~22:00) · 피트니스 (06:00~22:00)",
        "사우나·실내 수영장·피트니스 투숙객 기준 인원(2인) 무료 (1박 1회) · 미니바 무료 · 거제 케이블카 무료 탑승권 1인 1매 (2026년 12월 입실 기준)",
        "조식 뷔페 모닝아일랜드(본관 1층) — 평일 06:00~09:30, 주말·공휴일 06:30~09:30"
      ],
      tip: "2005년에 지어진 건물이라 객실 곳곳에 세월감이 있어요. 거제 케이블카 무료 탑승권은 2026년 12월 입실 기준이라 방문 전에 운영 여부를 확인해 보세요.",
      reel: "https://www.instagram.com/reel/DhkS2tMyxDS/",
      rank: 13.2
    },
    {
      num: 31,
      slug: "geoje-sonocalm",
      name: "소노캄 거제",
      nameEn: "Sono Calm Geoje",
      country: "한국",
      city: "거제",
      keyword: "거제",
      hid: "463065",
      ids: { coupangtravel: "jTPHXLenPo", tripcom: "5085169", hotelscombined: "705932", yeogi: "https://3ha.in/r/1213141", nol: "" }, // #31 쿠팡트래블 숙소 제휴 링크(패밀리·상품 10000000492979, 상대 비서 보고·상품페이지명 '소노캄거제' 확인 2026-12-30) · 트립닷컴 hotelId 5085169 '소노캄 거제' 검증(2026-12-30) · 호텔스컴바인 h705932 '소노캄 거제' 검증(2026-12-30) · 아고다 hid 463065 '소노캄 거제 (SONO CALM GEOJE)'(2026-12-30 확인) · 여기어때 단축링크 1213141→yeogi 6605 '소노캄 거제' 확인(2026-12-30)
      img: "images/31_geoje_sonocalm.jpg",
      images: ["images/31_geoje_sonocalm.jpg"],
      desc: "전 객실 오션뷰·야경, 마리나베이 요트 일출이 보이는 거제 지세포항 해안 리조트",
      tags: ["전 객실 오션뷰", "마리나베이 요트", "지세포항 일출"],
      themes: ["view", "family", "infinity"],
      points: [
        "지세포항·한려해상국립공원을 앞에 둔 해안 리조트 — 전 객실 오션뷰, 객실에서 마리나베이 요트와 일출을 바라봄",
        "마리나베이 요트·제트 크루저 체험 (유료)과 해안 산책로",
        "실내외 수영장·사우나·오션 어드벤처 워터파크 (부대시설은 운영 일정·요금 현장 확인)",
        "조식 뷔페 07:00~10:00 · 체크인 15:00, 체크아웃 11:00"
      ],
      tip: "워터파크 오션 어드벤처는 별도 요금이고, 겨울철에는 운영하지 않을 수 있어요. 객실 전체가 오션뷰라 어느 방을 잡아도 바다가 보여요.",
      reel: "https://www.instagram.com/trippickup/reel/DhkTkREveN4/",
      rank: 13.3
    },
    {
      num: 32,
      slug: "yongpyong-mona",
      name: "모나용평 (용평리조트)",
      nameEn: "Mona Yongpyong",
      country: "한국",
      city: "평창",
      keyword: "용평",
      hid: "407461",
      ids: { coupangtravel: "jSlOJ9b7vw", tripcom: "2892834", hotelscombined: "375535", yeogi: "https://3ha.in/r/1213148", nol: "" }, // #32 쿠팡트래블 숙소 제휴 링크(그린피아콘도 38타입 마운틴뷰·상품 10000011368622, 상대 비서 보고·상품페이지명 '모나 용평리조트' 확인 2026-12-30) · 트립닷컴 hotelId 2892834 '모나 용평 호텔' 검증(2026-12-30) · 호텔스컴바인 h375535 '모나 용평 호텔' 검증(2026-12-30) · 아고다 hid 407461 '모나 용평 호텔 (Mona Yongpyong Hotel)'(2026-12-30 확인) · 여기어때 단축링크 1213148→yeogi 6756 '모나 용평리조트' 확인(2026-12-30)
      img: "images/32_yongpyong_mona.jpg",
      images: ["images/32_yongpyong_mona.jpg"],
      desc: "발왕산(1,458m) 눈꽃과 왕복 7.4km 국내 최대 케이블카, 천년주목숲길·스카이워크를 품은 용평리조트 스키장 기슭",
      tags: ["발왕산 눈꽃", "국내 최대 케이블카", "천년주목숲길"],
      themes: ["view", "family"],
      points: [
        "발왕산(1,458m) 정상까지 이어지는 왕복 7.4km 국내 최대 케이블카 — 겨울 눈꽃과 산 정상 전망",
        "천년주목숲길과 발왕산 스카이워크, 용평 스키장 슬로프 바로 앞",
        "평창 대관령면 올림픽로 715 — 진부역·대관령 방면 이동이 편하고 무료 주차",
        "리조트 안에 실내 수영장·사우나·워터파크(피크아일랜드) 등 부대시설"
      ],
      tip: "케이블카와 스카이워크는 날씨에 따라 운행이 멈출 수 있어요. 객실 타입(호텔·콘도)마다 취사 가능 여부가 달라요.",
      reel: "https://www.instagram.com/trippickup/reel/DhjpFnjx4DP/",
      rank: 13.4
    },
    {
      num: 33,
      slug: "kobe-arima-nebi",
      name: "아리마 온천 네비",
      nameEn: "Arima Hot Spring Nebi",
      country: "일본",
      city: "고베",
      keyword: "아리마신상",
      hid: "86288991",
      ids: { coupangtravel: "jUbNBOHdcG", tripcom: "133471566", hotelscombined: "", yeogi: "https://3ha.in/r/1213166", nol: "" }, // #33 쿠팡트래블 숙소 제휴 링크(디럭스 트윈룸·상품 10000011428202, 2026-12-30 파트너스 Open API 발급·상품페이지명 '아리마 온천 네비' 확인) · 트립닷컴 hotelId 133471566 '아리마 온천 호텔 네비' 검증(2026-12-30) · 아고다 hid 86288991(상대 비서 안내·중복 리스팅 97549204·83491344 사용 금지, 2026-12-30) · 여기어때 단축링크 1213166→yeogi 3510972 'nebi, 아리마초, 고베' 확인(2026-12-30) · 호텔스컴바인 미등재(호텔스컴바인 아리마온천 목록·검색에서 확인 안 됨)
      img: "images/33_kobe_arima_nebi.jpg",
      images: ["images/33_kobe_arima_nebi.jpg"],
      desc: "2026년 10월 개관 6실 프라이빗 스위트 — 전 객실 24시간 금천 노천탕·프라이빗 사우나·냉수 내탕",
      tags: ["전 객실 금천 노천탕", "프라이빗 사우나", "6실 스위트"],
      themes: ["onsen"],
      points: [
        "2026년 10월 2일 개관 — 한 층에 한 객실, 전 6실 스위트 (73~94㎡, 1~4인)",
        "전 객실 24시간 이용 가능한 금천(金泉) 노천탕 + 프라이빗 사우나 + 냉수 겸용 실내탕",
        "석식·조식은 도보 약 3분 거리 자매관 미유키소 하나무스비에서 · 자매관 대욕장(금천·은천) 이용 가능",
        "아리마온천역 도보 약 10분, 아리마온천역·버스 정류장 무료 송영 · 무료 주차 50대"
      ],
      tip: "객실마다 사우나가 있어 만 12세 이하 아동은 투숙할 수 없어요. 체크인은 자매관 미유키소 하나무스비에서 하고, 입욕세 1인 150엔은 별도예요.",
      reel: "https://www.instagram.com/reel/Dhj97n8yB_O/",
      rank: 13.5
    },
    {
      num: 34,
      slug: "tokyo-1-hotel",
      name: "1 호텔 도쿄",
      nameEn: "1 Hotel Tokyo",
      country: "일본",
      city: "도쿄",
      keyword: "아카사카신상",
      hid: "76675434",
      ids: { coupangtravel: "jUbNBX6d5g", tripcom: "131972084", hotelscombined: "1072960555", yeogi: "https://3ha.in/r/1213180", nol: "" }, // #34 쿠팡트래블 숙소 제휴 링크(알코브 킹·상품 10000011321474, 2026-12-30 파트너스 Open API 발급·상품페이지명 '1 호텔 도쿄' 확인) · 트립닷컴 hotelId 131972084 '1 호텔 도쿄' 검증(2026-12-30) · 호텔스컴바인 h1072960555 '1 호텔 도쿄' 검증(2026-12-30) · 아고다 hid 76675434(상대 비서 안내·1 Homes Tokyo 혼동 금지, 2026-12-30) · 여기어때 단축링크 1213180→yeogi 3373498 '1 호텔 도쿄, 아카사카' 확인(2026-12-30)
      img: "images/34_tokyo_1hotel.jpg",
      images: ["images/34_tokyo_1hotel.jpg"],
      desc: "2026년 3월 개관 1 Hotels 아시아 1호점 — 38~43층 211실, 도쿄 타워 전망·38층 18m 실내 수영장",
      tags: ["도쿄 타워 전망", "38층 실내 수영장", "하맘 스파"],
      themes: ["view"],
      points: [
        "2026년 3월 5일 개관 — 1 Hotels 아시아 1호점, 도쿄 월드 게이트 아카사카 38~43층 211실",
        "도쿄 타워를 바라보는 객실, 38층 로비·레스토랑 NINI·바&라운지",
        "38층 18m 실내 수영장 · 하맘을 갖춘 스파 · 피트니스 센터",
        "도쿄 메트로 긴자선·난보쿠선 다메이케산노역 직결, 아카사카·롯폰기 도보권"
      ],
      tip: "실내 수영장은 투숙객 무료예요. 주차는 자가 1박 4,000엔·발레 6,000엔이고, 반려동물 동반은 30,000엔(1회)이 추가돼요.",
      reel: "https://www.instagram.com/reel/DhkTKx2S6ZL/",
      rank: 13.6
    },
    {
      num: 35,
      slug: "muju-deogyusan-resort",
      name: "무주덕유산리조트",
      nameEn: "Muju Deogyusan Resort",
      country: "한국",
      city: "무주",
      keyword: "무주",
      hid: "92474409",
      ids: { coupangtravel: "jT5bwTyTzU", tripcom: "23149820", hotelscombined: "3814734", yeogi: "https://3ha.in/r/1220869", nol: "" }, // #35 쿠팡트래블 숙소 제휴 링크(가족호텔 실버·상품 10000011567114, 상대 비서 보고 단축링크→상품ID·상품페이지명 '무주 덕유산 리조트' 확인 2026-12-31) · 트립닷컴 hotelId 23149820 '무주 덕유산리조트' 검증(2026-12-31) · 호텔스컴바인 h3814734 '무주 덕유산 리조트' 검증(2026-12-31) · 아고다 hid 92474409 '무주 덕유산리조트' 검증(2026-12-31) · 여기어때 단축링크 1220869→yeogi 87525 '무주 덕유산 리조트' 확인(2026-12-31)
      img: "images/35_muju_deogyusan.jpg",
      images: ["images/35_muju_deogyusan.jpg"],
      desc: "덕유산 국립공원 내 알프스풍 리조트 — 관광곤도라 15분, 설천봉(1,520m) 상제루·향적봉 눈꽃 트레킹",
      tags: ["덕유산 눈꽃", "관광곤도라", "알프스풍 리조트"],
      themes: ["view", "family"],
      points: [
        "덕유산 국립공원 안 212만 평 부지의 오스트리아풍 산악 리조트 — 티롤호텔·가족호텔로 구성",
        "전북 무주군 설천면 만선로 185 — 무주관광곤도라까지 차로 약 15분, 설천봉(1,520m) 상제루·향적봉(1,614m) 눈꽃 트레킹",
        "겨울 스키장(실크로드 슬로프)과 골프장·사우나 등 부대시설 운영",
        "무료 주차·24시간 프런트, 티롤호텔 2층 조식당 운영"
      ],
      tip: "곤도라와 스키장은 날씨·시즌에 따라 운행이 달라져요. 티롤호텔과 가족호텔은 건물이 따로라 예약 전에 객실 타입을 확인해 보세요. 사우나는 별도 요금이에요.",
      reel: "https://www.instagram.com/trippickup/reel/DhmOIOmOOWy/",
      rank: 13.7
    },
    {
      num: 36,
      slug: "seoul-signiel",
      name: "시그니엘 서울",
      nameEn: "SIGNIEL SEOUL",
      country: "한국",
      city: "서울",
      keyword: "서울",
      hid: "2066635",
      ids: { coupangtravel: "jVQIOPb0P6", tripcom: "19624480", hotelscombined: "2781987", yeogi: "https://3ha.in/r/1220872", nol: "" }, // #36 쿠팡트래블 숙소 제휴 링크(Grand Deluxe Double River View·상품 10000001812140, 2026-12-31 파트너스 Open API 발급·상품페이지명 '시그니엘 서울' 확인) · 트립닷컴 hotelId 19624480 '시그니엘 서울' 검증(2026-12-31) · 호텔스컴바인 h2781987 '시그니엘 서울' 검증(2026-12-31) · 아고다 hid 2066635 '시그니엘 서울 (Signiel Seoul)' 검증(2026-12-31) · 여기어때 단축링크 1220872→yeogi 59067 '시그니엘 서울' 확인(2026-12-31) · 참고: 상대 비서 안내 단축링크 jVwxRYwI8G(상품 10000011405213)는 '시그니엘 부산' 상품으로 확인되어 미사용
      img: "images/36_seoul_signiel.jpg",
      images: ["images/36_seoul_signiel.jpg"],
      desc: "롯데월드타워 76~101층 해발 555m 국내 최고층 호텔 — 235실 전 객실 한강·석촌호수 뷰, 85층 수영장",
      tags: ["국내 최고층 호텔", "한강·석촌호수 뷰", "85층 수영장"],
      themes: ["view", "infinity"],
      points: [
        "롯데월드타워 76~101층, 해발 555m 국내 최고층 호텔 — 235실 전 객실 한강·석촌호수 조망",
        "79층 로비, 85층 실내 수영장·피트니스·사우나 (매월 마지막 수요일 휴장)",
        "미쉐린 스타 레스토랑 비채나와 STAY 등 다이닝, 살롱 드 시그니엘 라운지",
        "2·8호선 잠실역 도보 약 6분, 롯데월드몰·롯데월드 어드벤처 직결"
      ],
      tip: "수영장·피트니스·사우나는 06:00~22:00 운영하고 매월 마지막 수요일은 휴장해요. 조식은 성인 1인 75,000원이고, 체크인 시 1박 200,000원 보증금이 필요해요.",
      reel: "https://www.instagram.com/trippickup/reel/Dhm3x4cvO2R/",
      rank: 13.8
    },
    {
      num: 37,
      slug: "jeju-haevichi",
      name: "해비치 호텔&리조트 제주",
      nameEn: "Haevichi Hotel & Resort Jeju",
      country: "한국",
      city: "제주",
      keyword: "1, 2, 온수, 제주",
      hid: "178625",
      ids: { coupangtravel: "jVQIOHHkjI", tripcom: "988329", hotelscombined: "119470", yeogi: "https://3ha.in/r/1220875", nol: "" }, // #37 쿠팡트래블 숙소 제휴 링크(호텔 슈페리어 빌리지뷰, 킹·상품 10000000023352, 2026-12-31 파트너스 Open API 발급·상품페이지명 '해비치 호텔 & 리조트 제주' 확인) · 트립닷컴 hotelId 988329 '해비치 호텔 & 리조트' 검증(2026-12-31) · 호텔스컴바인 h119470 '해비치 호텔 & 리조트' 검증(2026-12-31) · 아고다 hid 178625 '해비치 호텔 앤 리조트 제주 (Haevichi Hotel & Resort Jeju)' 검증(2026-12-31) · 여기어때 단축링크 1220875→yeogi 6654 '해비치 호텔&리조트' 확인(2026-12-31)
      img: "images/37_jeju_haevichi.jpg",
      images: ["images/37_jeju_haevichi.jpg"],
      desc: "제주 표선 5성급 리조트 — 사계절 온수 풀(실내 25m 06:30~22:00 / 야외 09:00~22:00), 노을 오션뷰 야외 수영",
      tags: ["사계절 온수 풀", "오션뷰 야외 수영", "표선 해변"],
      themes: ["view", "family"],
      points: [
        "제주 서귀포시 표선면 민속해안로 537 — 표선 해비치 해변·제주민속촌 도보권, 503실 5성급 리조트",
        "사계절 온수 트윈 풀 — 실내 25m 06:30~22:00 / 야외 09:00~22:00",
        "노을 오션뷰 야외 수영과 성인 전용 야외 온수풀 '더 써드 풀'",
        "실내 수영장·사우나·피트니스·스파, 레스토랑·뷔페, 공항 셔틀 운행"
      ],
      tip: "트윈 풀·더 써드 풀은 정기 휴장일이 있고, 더 써드 풀은 19세 이상만 이용할 수 있어요. 공항 셔틀은 오전 시간대 위주로 운행돼요.",
      reel: "https://www.instagram.com/reel/Dhm3jg9yGU_/",
      rank: 13.9
    },
    {
      num: 38,
      slug: "kyoto-omuro-kadensho",
      name: "교토 오무로 카덴쇼",
      nameEn: "Kyoto Omuro Kadensho",
      country: "일본",
      city: "교토",
      keyword: "교토온천",
      hid: "77987340",
      ids: { coupangtravel: "jVQIOX93Rs", tripcom: "133792963", hotelscombined: "11366638", yeogi: "https://3ha.in/r/1220892", nol: "" }, // #38 쿠팡트래블 숙소 제휴 링크(스탠다드 트윈룸 성인 전용·상품 10000011597614, 2026-12-31 파트너스 Open API 발급·상품페이지명 '오무로 카덴쇼 - 교리쓰 리조트' 확인) · 트립닷컴 hotelId 133792963 '교토 오무로 카덴쇼' 검증(2026-12-31) · 호텔스컴바인 h11366638 '교토 오무로 카덴쇼, 쿄리츠 리조트' 검증(2026-12-31) · 아고다 hid 77987340 '오무로 카덴쇼 - 교리쓰 리조트' 검증(2026-12-31·빈 중복 80191487·자매관 혼동 금지) · 여기어때 단축링크 1220892→yeogi 3458043 '교토 오무로 카덴쇼, 쿄리츠 리조트' 확인(2026-12-31)
      img: "images/38_kyoto_omuro_kadensho.jpg",
      images: ["images/38_kyoto_omuro_kadensho.jpg"],
      desc: "2026년 신상 성인 전용 료칸(67실) — 천연온천 대욕장, 24시간 무료 전세탕 4곳, 무료 야식 라멘·라운지",
      tags: ["성인 전용 료칸", "천연온천 대욕장", "24시간 전세탕 4곳"],
      themes: ["onsen"],
      points: [
        "2026년 7월 그랜드 오픈 — 교토 우쿄구 오무로 시바하시초, 전 67실 성인 전용 료칸",
        "천연온천 대욕장(내탕·사우나·냉수탕)과 24시간 무료 이용 가능한 전세탕 4곳(岩風呂·檜風呂·陶器風呂 2)",
        "3층 무료 라운지(오후 3시~밤 11시)와 무료 야식 라멘, 아이스크림·유산균 음료",
        "란덴 오무로닌나지역 도보 2분 — 교토역·아라시야마 무료 셔틀버스 (사전 예약)"
      ],
      tip: "만 13세 이상만 투숙할 수 있는 성인 전용 료칸이에요. 주차장이 없어 대중교통이나 무료 셔틀을 이용해야 하고, '우메코지 카덴쇼'·'아라시야마 카덴쇼'와 다른 곳이에요.",
      reel: "https://www.instagram.com/reel/DhmPLqjSstY/",
      rank: 14.0
    },
    {
      num: 39,
      slug: "miyako-canopy-hilton",
      name: "캐노피 바이 힐튼 오키나와 미야코 아일랜드 리조트",
      nameEn: "Canopy by Hilton Okinawa Miyako Island Resort",
      country: "일본",
      city: "미야코지마",
      keyword: "미야코신상",
      hid: "83495044",
      ids: { coupangtravel: "jVQIO5f164", tripcom: "133079681", hotelscombined: "11209730", yeogi: "https://3ha.in/r/1220897", nol: "" }, // #39 쿠팡트래블 숙소 제휴 링크(시티뷰 트윈룸·상품 10000011368926, 2026-12-31 파트너스 Open API 발급·상품페이지명 '캐노피 바이 힐튼 오키나와 미야코 아일랜드 리조트' 확인) · 트립닷컴 hotelId 133079681 '캐노피 바이 힐튼 오키나와 미야코 아일랜드 리조트' 검증(2026-12-31) · 호텔스컴바인 h11209730 '캐노피 바이 힐튼 오키나와 미야코 아일랜드 리조트' 검증(2026-12-31) · 아고다 hid 83495044 '캐노피 바이 힐튼 오키나와 미야코 아일랜드 리조트' 검증(2026-12-31·82572755·옆 힐튼 39557721 혼동 금지) · 여기어때 단축링크 1220897→yeogi 3307437 '캐노피 바이 힐튼 오키나와 미야코 아일랜드 리조트' 확인(2026-12-31)
      img: "images/39_miyako_canopy_hilton.jpg",
      images: ["images/39_miyako_canopy_hilton.jpg"],
      desc: "2026년 4월 신축 306실 — 12층 루프탑 25m 온수 인피니티풀, 이라부대교 뷰, 24시간 피트니스",
      tags: ["루프탑 인피니티풀", "이라부대교 뷰", "2026년 신축"],
      themes: ["view", "infinity"],
      points: [
        "2026년 4월 개관 — 미야코지마 히라라 쿠가이 550-7, 12층 306실",
        "12층 루프탑 25m 온수 인피니티풀 & 바 — 이라부대교와 미야코 블루, 석양 전망",
        "24시간 피트니스, 전동자전거·자전거 무료 대여, 미야코 공항 무료 셔틀 약 15분",
        "선셋 비치 도보 1분, 이웃 힐튼 오키나와 미야코 리조트의 수영장도 이용 가능"
      ],
      tip: "루프탑 인피니티풀은 투숙객 무료지만 데이베드 등은 유료일 수 있어요. 일반 객실은 대부분 욕조가 없고, 2027년 2월 19~22일에는 수영장 리노베이션이 예정돼 있어요.",
      reel: "https://www.instagram.com/reel/Dhm3P9VSYe3/",
      rank: 14.1
    },
    {
      num: 40,
      slug: "yangyang-solbeach",
      name: "쏠비치 양양",
      nameEn: "SOL BEACH YANGYANG",
      country: "한국",
      city: "양양",
      keyword: "나도",
      hid: "181785",
      ids: { coupangtravel: "jVRakxhaoK", tripcom: "4778055", hotelscombined: "312029", yeogi: "https://3ha.in/r/1223523", nol: "" }, // #40 쿠팡트래블 숙소 제휴 링크(상품 10000010793405 '[본사직양]쏠비치 양양'·상품페이지 제목 확인, 2027-01-01) · 트립닷컴 hotelId 4778055 '쏠비치 양양' 검증(2027-01-01) · 호텔스컴바인 h312029 '쏠 비치 양양, 양양' 검증(2027-01-01) · 아고다 hid 181785 '쏠비치 양양 (SOL BEACH YANGYANG)' propertyId 검증(2027-01-01) · 여기어때 단축링크 1223523→yeogi 6800 '쏠비치 양양 호텔' 확인(2027-01-01, 트립픽 #26 발급분 재활용)
      img: "images/40_yangyang_solbeach.jpg",
      images: ["images/40_yangyang_solbeach.jpg"],
      desc: "강원 양양 동해변 스페인 안달루시아풍 리조트 — 프라이빗 비치, 사계절 온수풀 오션플레이, 동해 해수 사우나",
      tags: ["프라이빗 비치", "사계절 온수풀", "동해 해수 사우나"],
      themes: ["view", "family"],
      points: [
        "강원특별자치도 양양군 손양면 선사유적로 678 — 스페인 안달루시아풍 건축의 동해변 리조트(503실)",
        "전용 프라이빗 비치와 해변 산책로, 동해 바다 전망",
        "오션플레이 사계절 온수풀 — 야외 노천탕과 실내 수영장",
        "동해 해수 사우나"
      ],
      tip: "조식 뷔페는 유료 사전 예약제이고 오션플레이 이용 요금도 별도일 수 있어요. 리조트동(센트로) 프런트는 주중에 운영하지 않아 체크인 장소를 확인해 보세요.",
      reel: "https://www.instagram.com/trippickup/reel/DhoyjwDBiGs/",
      rank: 14.2
    },
    {
      num: 41,
      slug: "bangkok-eastin-grand-sathorn",
      name: "이스틴 그랜드 호텔 사톤",
      nameEn: "Eastin Grand Hotel Sathorn",
      country: "태국",
      city: "방콕",
      keyword: "1, 2, 야경, 방콕",
      hid: "286835",
      ids: { coupangtravel: "jXvijU4db2", tripcom: "996730", hotelscombined: "629844", yeogi: "https://3ha.in/r/1228011", nol: "" }, // #41 쿠팡트래블 숙소 제휴 링크(상품 10000001930544 '이스틴 그랜드 호텔 사톤'·상품페이지 제목 확인, 2027-01-01 파트너스 Open API 발급) · 트립닷컴 hotelId 996730 '이스틴 그랜드 호텔 사톤 방콕' 검증(2027-01-01) · 호텔스컴바인 h629844 '이스틴 그랜드 호텔 사톤 방콕, 방콕' 검증(2027-01-01) · 아고다 hid 286835 '이스틴 그랜드 호텔 사톤' 검증(2027-01-01) · 여기어때 단축링크 1228011→yeogi overseas 404612 '이스틴 그랜드 호텔 사톤 방콕' 확인(2027-01-01, 라벨 'StayPick #41 이스틴 그랜드 사톤')
      img: "images/41_bangkok_eastin_sathorn.jpg",
      images: ["images/41_bangkok_eastin_sathorn.jpg"],
      desc: "BTS 수라삭역 4번 출구와 3층 직결 — 14층 인피니티풀, 24시간 피트니스, 5층 조식 뷔페, 방콕 야경",
      tags: ["BTS역 직결", "14층 인피니티풀", "5성급"],
      themes: ["infinity", "station", "view"],
      points: [
        "방콕 사톤 — BTS 수라삭역 4번 출구와 호텔 3층이 실내로 바로 연결",
        "14층 인피니티 수영장(06:00~22:00)과 키즈풀 — 방콕 시티뷰",
        "14층 피트니스 24시간 이용, 5층 더 글래스 하우스 조식 뷔페(06:00~11:30)",
        "객실 390실 · 2011년 개관, 2021년 리모델링 · 체크인 14:00 / 체크아웃 12:00"
      ],
      tip: "조식 뷔페는 현장가 기준 1인 700 THB이고 객실 요금에 포함된 상품도 있어요. 수영장은 밤 10시에 닫아요.",
      reel: "https://www.instagram.com/reel/DhpcLKqSYkM/",
      rank: 14.3
    },
    {
      num: 42,
      slug: "osaka-apa-namba-ekimae-tower",
      name: "APA 호텔 앤 리조트 오사카 난바 에키마에 타워",
      nameEn: "APA Hotel & Resort Osaka Namba Ekimae Tower",
      country: "일본",
      city: "오사카",
      keyword: "난바신상",
      hid: "55268476",
      ids: { coupangtravel: "jXvij4Yxwb", tripcom: "123339245", hotelscombined: "1071517592", yeogi: "https://3ha.in/r/1228024", nol: "" }, // #42 쿠팡트래블 숙소 제휴 링크(상품 10000010401305 'APA 호텔 앤 리조트 오사카 난바 에키마에 타워'·상품페이지 제목 확인, 2027-01-01 파트너스 Open API 발급) · 트립닷컴 hotelId 123339245 'APA 호텔 & 리조트 오사카 난바 역앞 타워' 검증(2027-01-01) · 호텔스컴바인 h1071517592 'APA 호텔 & 리조트 오사카 난바 역앞 타워, 오사카' 검증(2027-01-01) · 아고다 hid 55268476 'APA 호텔 앤 리조트 오사카 난바 에키마에 타워' 검증(2027-01-01·빈 중복 60484481 혼동 금지) · 여기어때 단축링크 1228024→yeogi overseas 2987210 'APA 호텔 & 리조트 오사카 난바 에키마에 타워' 확인(2027-01-01, 라벨 'StayPick #42 오사카 난바 APA 타워')
      img: "images/42_osaka_apa_namba_tower.jpg",
      images: ["images/42_osaka_apa_namba_tower.jpg"],
      desc: "JR 난바역 도보 1분 — 2024년 12월 개관 40층 타워, 40층 무료 전망 테라스와 4층 무료 대욕장·노천탕·사우나",
      tags: ["JR 난바역 도보 1분", "40층 전망 테라스", "4층 대욕장·노천탕"],
      themes: ["station", "view"],
      points: [
        "오사카 나니와구 — JR 난바역 도보 1분, OCAT 공항 리무진 90m, 도톤보리 600m",
        "2024년 12월 개관 40층 타워(2,055실) — 40층 무료 전망 테라스(06:30~22:00)",
        "4층 무료 대욕장·노천탕·사우나 — 광명석 인공온천(15~26시 / 6~10시)",
        "기본 객실 11㎡ — 체크아웃 10:00, 조식·오사카부 숙박세 별도"
      ],
      tip: "대욕장은 광명석을 채용한 인공 온천이에요. 기본 객실이 11㎡로 좁은 편이고 체크아웃이 오전 10시라 일정에 여유를 두는 게 좋아요. 조식과 오사카부 숙박세는 별도예요.",
      reel: "https://www.instagram.com/reel/Dhoy1XOyc8m/",
      rank: 14.4
    },
    {
      num: 43,
      slug: "jeju-shillastay-plus-ihotewoo",
      name: "신라스테이 플러스 이호테우",
      nameEn: "Shilla Stay Plus Ihotewoo",
      country: "한국",
      city: "제주",
      keyword: "제주온수풀",
      hid: "52027630",
      ids: { coupangtravel: "jXvikfxKNM", tripcom: "117574171", hotelscombined: "10357751", yeogi: "https://3ha.in/r/1214059", nol: "" }, // #43 쿠팡트래블 숙소 제휴 링크(상품 10000010285049 '신라스테이 플러스 제주 이호테우'·상품페이지 제목 확인, 2027-01-01 파트너스 Open API 발급) · 트립닷컴 hotelId 117574171 '신라스테이 플러스 제주 이호테우' 검증(2027-01-01) · 호텔스컴바인 h10357751 '신라스테이 플러스 제주 이호테우, 제주시' 검증(2027-01-01) · 아고다 hid 52027630 '신라스테이 플러스 제주 이호테우 (Shilla Stay Plus Jeju Iho Tewoo)' propertyId 검증(2027-01-01) · 여기어때 단축링크 1214059→yeogi 79855 '신라스테이 플러스 이호테우' 확인(2027-01-01, 기발급분 재활용)
      img: "images/43_jeju_shillastay_ihotewoo.jpg",
      images: ["images/43_jeju_shillastay_ihotewoo.jpg"],
      desc: "제주공항 차 약 15분, 이호테우 해변 바로 앞 — 1층 야외 온수풀 투숙객 무료, 오션뷰·벙커룸 등 가족 객실",
      tags: ["야외 온수풀", "이호테우 해변 앞", "오션뷰 객실"],
      themes: ["view", "family"],
      points: [
        "제주특별자치도 제주시 연대마을길 76 — 제주공항 차 약 15분, 이호테우 해변 바로 앞",
        "1층 야외 온수풀 투숙객 무료(09:00~22:00 6회차 운영, 기상 변동)",
        "오션뷰 객실, 2층 침대 벙커룸·패밀리 더블 등 3~4인 가족·친구 객실 타입",
        "객실 211실 · 체크인 15:00 / 체크아웃 11:00 · 조식 뷔페 별도"
      ],
      tip: "온수풀 운영 회차는 날씨에 따라 달라질 수 있어요. 조식과 카바나는 별도 유료이고 문신은 가려야 입장할 수 있어요.",
      reel: "https://www.instagram.com/reel/DhpcAddys34/",
      rank: 14.5
    },
    {
      num: 44,
      slug: "namhae-solbeach",
      name: "쏠비치 남해",
      nameEn: "SOL BEACH NAMHAE",
      country: "한국",
      city: "남해",
      keyword: "나도",
      hid: "73539167",
      ids: { coupangtravel: "jXxIDlfztA", tripcom: "128575165", hotelscombined: "1072601994", yeogi: "https://3ha.in/r/1235785", nol: "" }, // #44 쿠팡트래블 숙소 제휴 링크(상품 10000011245944 '[본사직영] 쏠비치 남해'·상품페이지 제목 확인, 2027-01-02) · 트립닷컴 hotelId 128575165 '쏠비치 남해' 검증(2027-01-02) · 호텔스컴바인 h1072601994 '쏠비치 남해, 남해' 검증(2027-01-02) · 아고다 hid 73539167 '쏠비치 남해 (Sol Beach Namhae)' propertyId 검증(2027-01-02) · 여기어때 단축링크 1235785→yeogi 84542 '쏠비치 남해 호텔' 확인(2027-01-02, 라벨 'StayPick #44 쏠비치 남해')
      img: "images/44_namhae_solbeach.jpg",
      images: ["images/44_namhae_solbeach.jpg"],
      desc: "경남 남해 미조면 — 사계절 온수 인피니티풀과 바다 위 야외 스케이트장(아이스비치), 스파&사우나를 갖춘 절벽 리조트",
      tags: ["사계절 온수 인피니티풀", "아이스비치", "스파&사우나"],
      themes: ["view", "family"],
      points: [
        "경상남도 남해군 미조면 쏠비치길 21 — 2025년 7월 개장, 451실 규모의 남해 절벽 리조트",
        "이탈리아 포시타노·다랭이논을 모티브로 한 곡선 건축 — 다도해 바다와 섬 전망",
        "사계절 온수 인피니티풀과 원형 자쿠지, 바다 위 야외 스케이트장(아이스비치)",
        "스파&사우나 — 체크인 15:00 / 체크아웃 11:00, 조식 뷔페 별도"
      ],
      tip: "인피니티풀·아이스비치·스파·사우나는 이용 요금이 별도일 수 있어 투숙 전에 확인해 보세요. 조식 뷔페는 별도이고 체크아웃은 오전 11시예요.",
      reel: "https://www.instagram.com/trippickup/reel/DhrXkb0hLip/",
      rank: 14.6
    },
    {
      num: 45,
      slug: "singapore-jw-marriott-south-beach",
      name: "JW 메리어트 호텔 싱가포르 사우스 비치",
      nameEn: "JW Marriott Hotel Singapore South Beach",
      country: "싱가포르",
      city: "마리나 베이",
      keyword: "1, 2, 야경, 싱가포르",
      hid: "1620069",
      ids: { coupangtravel: "", tripcom: "2488786", hotelscombined: "2227565", yeogi: "https://3ha.in/r/1235794", nol: "" }, // #45 쿠팡트래블 미입점(검색 0건, 2027-01-02) · 트립닷컴 hotelId 2488786 'JW 메리어트 호텔 싱가포르 사우스 비치' 검증(2027-01-02) · 호텔스컴바인 h2227565 'JW 메리어트 호텔 싱가포르 사우스 비치, 싱가포르' 검증(2027-01-02) · 아고다 hid 1620069 'JW 메리어트 호텔 싱가포르 사우스 비치' 검증(2027-01-02, 스테이픽 #20 검증분) · 여기어때 단축링크 1235794→yeogi overseas 43644 확인(2027-01-02, 라벨 'StayPick #45 JW 메리어트 싱가포르')
      img: "images/45_singapore_jw_marriott.jpg",
      images: ["images/45_singapore_jw_marriott.jpg"],
      desc: "에스플러네이드 MRT 지하 연결 — 18층 인피니티풀 플로우18과 수중 선베드에서 마리나베이 야경, 6층 인피니티풀도",
      tags: ["18층 인피니티풀", "수중 선베드", "마리나베이 야경"],
      themes: ["infinity", "view"],
      points: [
        "싱가포르 30 Beach Road — 에스플러네이드 MRT 출구 F와 지하로 바로 연결, 창이공항 차 약 20분",
        "18층 인피니티풀 '플로우18'(06:00~21:00)과 수중 선베드 — 마리나베이 스카이라인 야경",
        "6층 인피니티풀 '에브6'(10:00~19:00) · 18층 피트니스 24시간 무료 · 스파 by JW(10:00~20:00)",
        "객실 634실 · 지상 21층 · 체크인 15:00 / 체크아웃 12:00 — 마리나베이 뷰는 '프리미어 마리나 베이 뷰' 객실"
      ],
      tip: "18층 인피니티풀은 밤 9시에 닫고 6층 풀은 오후 7시에 닫아요. 조식 뷔페 '비치 로드 키친'은 1층 06:30~10:30 유료이고 주차도 유료예요.",
      reel: "https://www.instagram.com/reel/DhsBG8hy9Yl/",
      rank: 14.7
    },
    {
      num: 46,
      slug: "tokyo-apa-keisei-ueno-ekimae-minami",
      name: "APA 호텔 게이세이 우에노 에키마에 미나미",
      nameEn: "APA Hotel Keisei Ueno Ekimae Minami",
      country: "일본",
      city: "도쿄",
      keyword: "우에노신상",
      hid: "87474241",
      ids: { coupangtravel: "jY997fqtwW", tripcom: "134557469", hotelscombined: "1073721799", yeogi: "https://3ha.in/r/1235804", nol: "" }, // #46 쿠팡트래블 숙소 제휴 링크(상품 10000011404347 'APA 호텔 게이세이 우에노 에키마에 미나미'·상품페이지 제목 확인, 2027-01-02 파트너스 Open API 발급) · 트립닷컴 hotelId 134557469 'APA 호텔 게이세이 우에노 에키마에 미나미 (겐요노유)' 검증(2027-01-02) · 호텔스컴바인 h1073721799 'APA 호텔 게이세이 우에노 에키마에 미나미, 도쿄' 검증(2027-01-02·다른 APA 우에노 지점 2503016·1070846917 미사용) · 아고다 hid 87474241 'APA 호텔 게이세이 우에노 에키마에 미나미' 검증(2027-01-02) · 여기어때 단축링크 1235804→yeogi overseas 4483458 확인(2027-01-02, 라벨 'StayPick #46 APA 우에노 미나미')
      img: "images/46_tokyo_apa_ueno_minami.jpg",
      images: ["images/46_tokyo_apa_ueno_minami.jpg"],
      desc: "도쿄 우에노 2026년 8월 신축 — 지하철 3개 역 도보 1분, 14층 준천연 광명석 인공 방식 대욕전·노천탕 무료, 사우나 없음",
      tags: ["2026년 8월 신축", "14층 대욕전·노천탕", "지하철 3개 역 도보 1분"],
      themes: ["station"],
      points: [
        "도쿄 다이토구 우에노 2-6-11 — 2026년 8월 12일 개관, 우에노히로코지·우에노오카치마치역 도보 1분, JR 우에노역 도보 6분",
        "게이세이 우에노역 도보 5분 — 나리타 공항 스카이라이너 연결(최단 약 50분)",
        "14층 준천연 광명석 인공 방식 대욕전·노천탕 무료(15:00~26:00 / 06:00~10:00) — 사우나 없음",
        "객실 412실 · 전 객실 금연 · 체크인 15:00 / 체크아웃 10:00"
      ],
      tip: "대욕장은 천연 온천이 아닌 광명석 인공 방식이고 사우나가 없어요. 객실이 11㎡ 안팎으로 좁은 편이고 조식은 유료(07:00~10:00), 일본 숙박세는 별도예요.",
      reel: "https://www.instagram.com/reel/DhrXZbgSrP9/",
      rank: 14.8
    },
    {
      num: 47,
      slug: "kyoto-holiday-inn-gojo",
      name: "홀리데이 인 교토 고조 by IHG",
      nameEn: "Holiday Inn Kyoto Gojo by IHG",
      country: "일본",
      city: "교토",
      keyword: "교토타워뷰",
      hid: "69275",
      ids: { coupangtravel: "jY997n5Bng", tripcom: "123042204", hotelscombined: "1071682899", yeogi: "https://3ha.in/r/1235799", nol: "" }, // #47 쿠팡트래블 숙소 제휴 링크(상품 10000010876858 '홀리데이 인 교토 고조 바이 IHG'·상품페이지 제목 확인, 2027-01-02 파트너스 Open API 발급) · 트립닷컴 hotelId 123042204 '홀리데이 인 교토 고조 바이 IHG' 검증(2027-01-02) · 호텔스컴바인 h1071682899 '홀리데이 인 교토 고조 바이 IHG, 교토' 검증(2027-01-02) · 아고다 hid 69275 '홀리데이 인 교토 고조 바이 IHG' 검증(2027-01-02) · 여기어때 단축링크 1235799→yeogi overseas 3032300 확인(2027-01-02, 라벨 'StayPick #47 홀리데이 인 교토 고조')
      img: "images/47_kyoto_holidayinn_gojo.jpg",
      images: ["images/47_kyoto_holidayinn_gojo.jpg"],
      desc: "교토 고조 2025년 1월 신축 — 지하철 고조역 도보 2분·교토역 1정거장, 교토타워가 보이는 13층 대욕장 무료",
      tags: ["지하철 고조역 도보 2분", "2025년 신축", "교토타워 뷰 대욕장"],
      themes: ["station", "view"],
      points: [
        "교토 시모교구 히가시카자리야초 179 — 2025년 1월 개관, 지하철 고조역 도보 2분·교토역 1정거장",
        "13층 대욕장 무료 — 교토타워가 보이는 창 (천연온천·사우나·노천탕 아님)",
        "3층 피트니스 24시간 무료 · 2층 조식 뷔페 'BONDO'(06:30~10:30)",
        "객실 183실 · 만 12세 이하 성인 동반 시 기존 침대 숙박·조식 무료 · 교토시 숙박세 별도"
      ],
      tip: "대욕장은 천연 온천이 아니라 일반 가열식 목욕탕이에요. 교토시 숙박세는 별도로 내야 하고, 만 12세 이하 무료 혜택은 성인 1명당 아동 1명 기준이에요.",
      reel: "https://www.instagram.com/reel/DhsAuFfyknr/",
      rank: 14.9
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
    { id: "tokyo-subway", region: "일본", area: "도쿄", kind: "교통패스", title: "도쿄 지하철 패스", blurb: "도쿄 메트로·도에이 지하철을 자유롭게 오갈 때 쓰는 교통 패스예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/activity/1552-subway-ticket-tokyo/?aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "japan-esim", region: "일본", area: "일본 전역", kind: "eSIM", title: "일본 데이터 eSIM", blurb: "도착하자마자 바로 쓸 수 있는 일본 데이터 eSIM. 공항에서 유심을 바꿀 필요 없어요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=일본 eSIM&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "osaka-pass", region: "일본", area: "오사카", kind: "교통패스", title: "오사카 시내 교통·관광 패스", blurb: "오사카 지하철과 주요 관광지 입장을 하나로 묶어 쓰는 패스예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/activity/82312-amazing-pass-osaka/?aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "kyoto-nara-bus", region: "일본", area: "교토·나라", kind: "투어·입장권", title: "교토·나라 버스 투어", blurb: "하루에 교토와 나라의 명소를 도는 버스 투어예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=교토 나라 버스&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "fukuoka-pass", region: "일본", area: "후쿠오카", kind: "교통패스", title: "후쿠오카 시내 교통 패스", blurb: "후쿠오카 시내 지하철·버스를 묶어 쓸 수 있는 교통 패스예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/activity/94833-fukuoka-tourist-city-pass/?aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "okinawa-island", region: "일본", area: "오키나와", kind: "투어·입장권", title: "오키나와 아일랜드 투어", blurb: "오키나와 바다를 하루 동안 둘러보는 섬 투어예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=오키나와 투어&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "hokkaido-winter", region: "일본", area: "삿포로·홋카이도", kind: "투어·입장권", title: "홋카이도 겨울 투어", blurb: "삿포로·홋카이도 겨울 명소를 도는 투어예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=홋카이도 투어&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "hakone-freepass", region: "일본", area: "하코네", kind: "교통패스", title: "하코네 프리패스", blurb: "신주쿠 왕복과 하코네 등산철도·케이블카 등을 묶은 교통 패스예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=하코네 프리패스&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "danang-bana", region: "동남아", area: "다낭·호이안", kind: "투어·입장권", title: "바나힐·골든브리지 투어", blurb: "다낭 여행의 대표 코스, 바나힐과 골든브리지 투어예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=다낭 바나힐&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "nhatrang-hopper", region: "동남아", area: "나트랑·푸꾸옥", kind: "투어·입장권", title: "아일랜드 호핑 투어", blurb: "섬을 돌며 스노클링과 해변을 즐기는 호핑 투어예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=나트랑 호핑투어&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "bangkok-tour", region: "동남아", area: "방콕", kind: "투어·입장권", title: "방콕 근교·수상시장 투어", blurb: "방콕 근교와 수상시장을 도는 반일·일일 투어예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=방콕 투어&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "greater-china-esim", region: "중화권", area: "타이베이·홍콩·싱가포르", kind: "eSIM", title: "중화권 데이터 eSIM", blurb: "타이베이·홍콩·싱가포르 여행에 쓰는 데이터 eSIM이에요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=중국 eSIM&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "singapore-attraction", region: "중화권", area: "싱가포르", kind: "투어·입장권", title: "싱가포르 인기 명소 입장권", blurb: "싱가포르의 인기 명소 입장권을 한곳에 모아 두었어요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=싱가포르 입장권&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } },
    { id: "korea-citypass", region: "한국", area: "부산·제주·대전", kind: "투어·입장권", title: "국내 시티투어·입장권", blurb: "부산·제주·대전 여행에 붙이는 시티투어와 입장권이에요.", partners: ["myrealtrip", "klook"], links: { myrealtrip: "https://myrealt.rip/1LTAld1", klook: "https://www.klook.com/ko/search/result/?query=서울 패스&aid=32838" } },
    { id: "guam-island", region: "괌", area: "투몬", kind: "투어·입장권", title: "괌 아일랜드 투어", blurb: "괌의 바다와 명소를 하루에 도는 아일랜드 투어예요.", partners: ["klook", "myrealtrip"], links: { klook: "https://www.klook.com/ko/search/result/?query=괌 투어&aid=32838", myrealtrip: "https://myrealt.rip/1LTAld1" } }
  ],

  /* 여행 준비물 — 쿠팡 파트너스 추천템 32종 · 8개 분류 (2026-12-31 2차 개편: 품목별 4종 다중 상품 + 실제 상품 사진).
     2026-12-31 3차: 인물 모델 사진이 있던 6종(compression-1·2·4, adapter-2, neckpillow-1, slipper-1)을 제품 단독 사진 상품으로 교체.
     cat: 카테고리 필터 키 — "캐리어" | "압축 파우치" | "멀티어댑터" | "보조배터리" | "목베개" | "세면 파우치" | "워킹화·슬리퍼" | "겨울·기타" (app.js GEAR_CAT_ORDER).
     pid: 쿠팡 상품 ID. name: 쿠팡 파트너스 products/search가 반환한 productName 그대로(가격·평점·후기 수·'최저가' 표시하지 않음).
     image: products/search가 반환한 실제 productImage URL [확인: 32/32 HTTP 200].
     link: 쿠팡 파트너스 deeplink API로 발급한 단축 링크(link.coupang.com/a/..., HTTP 302 · lptag=AF7333803 32/32 확인).
     config.js coupangPartners.enabled = true 와 함께 '쿠팡에서 보기' 버튼이 켜집니다. */
  gear: [
    /* ── 캐리어 (4) ── */
    { id: "carrier-1", cat: "캐리어", pid: "9024110185", name: "기내용 대형 하드케이스 감성 디자인 여행 캐리어", image: "https://ads-partners.coupang.com/image1/6y7b1FwyJ66L-qrh64g447buBSvpiuXm8WzdAdtHkL88S2uBUmKBOKj2nSfxOihrzryi8UmCEurbiAcKuie3d99MsO5aOxsoIgVRp4wW93Jyh7bV5m-6D-pXcSn3IASI1mSiRfwGqviHZi79ocZPQY9id2W7k8yGDO-xC1JqyoHJMjp9uv8jX0EC3GOayUXlKQgNL-cRdVo7e1AkVse-PlpT3IVwUAZADI2luCnwHhoZ5j4IZGnkUga08Farxaj7lPGTJ5Tbrb5f6cDWodbi07FOh0kR8xPLLW6GN0IuyUivXoU6rPNS4FSW1H8cixL08Ie-Nk-bhGLhmHOyhOpf4eRExG0Ocr5mtKuxAtYTRQYbOIXZQVZS6yoqDz1-G5P4rDKXiQANOIAqlSpBa32jizwai7vRUsjM_JlgdnUpkjlHt-B1SUtZgsa50yM-v6XK9FSpMFHAXVaiOAlGu6d6REYqpEMjYpBWwJFq34TGKgBLu4DZUZ2ViZCznhakRRqFXZDsRcFFFvcU2YqP24pq9a85hJ2agli79FSADemUaKuiQ4tNwdSbp7dPx_KHNRYk6EaCfsPlqK_przeDyyVUl8MMMmqh_TpAzbe2cYBxtg==", link: "https://link.coupang.com/a/jUnTOtlijA" },
    { id: "carrier-2", cat: "캐리어", pid: "9438176504", name: "모먼트리 10년 A/S 독일 100% PC 올인원 여행 출장 캐리어 [NO 배터리 무게측정장치 탑재]", image: "https://ads-partners.coupang.com/image1/ctk2jBLKX7UYL61LcmimDQRvWpqgDh3Dmzq5bHc5bxHviT5Q5nyWMI-DEqWutSULMO5gmLS0GLVZO7u5SQG7pAOfYLqqlDgnHP8Lc68_ttRnG0OS__LMc7U-5_rMtUdVSlrwcGo79Jo85aWsnTFhgMbLWPaul80QiyS_q9qQauNs8u1_kfHEaw5ELyak8ZD2bm0RFHBZNtqOYjkcr6n7PFoA7G_9OvK3MfiutSP3uOnur3DKAyqfHRfcJ01b5dalXtMhMt78ir6NYcgW2_EWuDSBNrvAHy6jewz083QDeY2LRaZwS7WeCS7yIZCYhvoHPVdCwGmCpBLtkT6ybllX6qbosCoUPH8XOuRYKkpnzA-YvYaOT561gvLdqTkmKpX1Ls09apeEMbGhSguZNRy7DnZftBR5v1XXr3Q6RzQUnGih6dEelgxkST8weJ2KIDfJOkGMYOIAnq95huU3QMTwkUQ5a9crMqiTmV-IAFjmToDMk2Q6QHEwpL11xzaxaqFrVroVkxI9Iy8sZlbPbO1SS2_Uq4M9-Fb7SHiJg-iKE-BvCz1gn-ajKli-n97YUCebHVdmT6fW8PjP3-nvK34CxrvUnQ==", link: "https://link.coupang.com/a/jUnTOygjOC" },
    { id: "carrier-3", cat: "캐리어", pid: "9724744641", name: "코르딕스 루프 위로 열리는 캐리어 대형 폴리카보네이트", image: "https://ads-partners.coupang.com/image1/_p7iXgD0DxCgSTKZ_rd7ZHQHhITk006l8HHqQ-swOv28_v243EliLYzYH97bkRjK8UKFiKRMTzhwhSiiF91Tgvbo2whbMrk2R9vQEcsDyGJzEK2HcxV46NYDVjdsE0lvQMZ4ceH3AoT9reVit-vB2nD2dI30JVUCxLizDGuxeW0aWilJ3vz08MI_9fFJ6oUIlA45Dp5bINfaTVK_e8iGZbpoxtjdoYwxpzhocoIVx67lDLSviFBwzmddKUg8gE8P_MfgiRMomtlyvy7cxf7xfidDc4glARJbHP36qWCmZ72Tm2OIySWX6JZHPPiyXIzYtHekKQOQEE55zcQiYdX3uSmke2khVGTj17Z-zx-bzl981g_tWOkGJrXKFP2vJA5DwU3hWw_S6fkt5PwSih8oe6PHee5-nfSSYq-gkPvSsmq7KtYZCQqLyuQa5MkrtR0b79dyPJGnrmIJElVIIbAVaJToyookBA_nbYFoOv2GRNcgiJOKwTz-R_eckV7PhIAs7e5GpGhhRBRdIRDJlxf6Y9NhixvwZx_NLHcFM_W7uuDQkxkpdPNsXHDoQFWYpKRqtAwfXCnyOeUsHgEbBlL_C2dxYQ==", link: "https://link.coupang.com/a/jUnTODU1y8" },
    { id: "carrier-4", cat: "캐리어", pid: "9672190575", name: "스위스밀리터리 캐리어 18인치 20인치 24인치 26인치 28인치 여행용 캐리어 코스모", image: "https://ads-partners.coupang.com/image1/rbcxSE0NY7C84ozHrbEdgzMHjd5Q71ReYArKGB-hAz4PRzbVlitTDlevSG6fwf4nSgZR2AfE8zKrXwZWLEmUGALosI6DQyZa2VpO5t9q_49xg82zlooxZI5C8vVWTjl5JrdjvI5gEh0ekDidero2901csqVSyqsHpseGxCuQuuBwKhAluuJaPGVMsk9rirQQM0zrPyJYDPbnc3Y7QFFAf0AopYIYZGkpR_FXEq295rtdeuryXzgA0Gr6DcEB-MTHoTHhq3XP_2ZDEfmb_UuzNo2lBPih39Us1spvYk0QdnMFyM1LDLqhxuRp0fwTLkep-84oq2gM--4sMj0ghovwgTVjLx5XnNUUpDyAbMSMt8DZpL8Q1D-c76ZbUinaS3sP8ZNxfXtHb3THSJFr-7XBjCmTLAmzYIwnYVsp8LyRNPEMxamCjzJt2R3vURIQeHddL6N1wc16ooAiXym1xf8QhYODwRfKOytASdUnrRncxYBfkhDyi3-h8sKa09YVi6XjpxUTCGR1K4VziWiPV559IWRLXUbKpsAWiEPbBLdT2m6gKwcBBOdlxRQQdPncBH4kiTVQCMkIBr0EfP1swD4bougm1r5y", link: "https://link.coupang.com/a/jUnTOIn2c0" },
    /* ── 압축 파우치 (4) ── */
    { id: "compression-1", cat: "압축 파우치", pid: "8172229923", name: "디모어 고급형 여행용 올인원 다기능 압축 파우치 10종 세트", image: "https://ads-partners.coupang.com/image1/Gt7KtHH7WAg6Ai1JGr_1dGD_F5GYNYKzXcXepoxgBlMuOqD37D3BnyFMvPboyashphLflr5Rs2uey7s3ZPWP-SfififfNqRiQ9EDnUG4FbXfCsvIwY-SHtscLV4k0fVoY2tlCBuBdEXH6n0brzjzbO-J7YC-_wiD_8pZKEQRiXhzUXVHWNTS0Ur_7lwCB45QvtWg8R1h4g90L3fzwX-eGkj69k6bvrpe_GFwUjWlgFfvY5gAkFR0wnjohga80mszQgMzWiY4Jl6xxlrN3WelEVZAF4q5nFRZZkJXl5pJ2WylHYnepTUsLDLuYMjkV6JSG_3oGHqiDOsuYk4WwqnnqHuyMZ5uxedwE6OjxA-NSJm82XY5GSxLxUseuVZQNAf-zui9jKQ8M3yX6tfU7ZKyt_SZ7PVWJiyOQChQGLtMMAOXo5Bre__47pqjCL1OpObGuPpsphNZRMEXyEwRXK87emwg9tz9m31739XFpezMWdotbftvlmsCW1qvCyYTmrVJEdvgdOlCW3cFcpWThx0vpd-3CTnm7qE=", link: "https://link.coupang.com/a/jUo2bEqPcG" },
    { id: "compression-2", cat: "압축 파우치", pid: "9519911373", name: "코멧 여행용 압축 파우치 4종 세트", image: "https://ads-partners.coupang.com/image1/Xggm-pSGN_99F1cSXqpE8EMdcC7bwh3Hbov5OLVB-G2brLAFz5Z-FsrWxnTwKJQlBlO5bNddNKNJ8eha12ripq2IKcR3b1cCfo1qXLFk7yeWCgUEjmMHVJoe5b7GyymoSXHvIDZlSFbqnuDRjoIdB2y626C7SUbDS7Qb_qi2-BxqDJDHE1ZfgcIeAIezrAvK-qvgPCnlgz2m3VXKKVk4sADjTJoXxqX0MMiW7FhjuQHbLC9O-ndRZxDAn34ZHO-SdA72mKGHH4MRSbR6O5Nhsgdi4CUd58s1bwc5eoQW7_r_JBR5IH3OxuF6kzqOzdpxEMX1qU7iOACGCFfrNqE-7eFNu0Hmdrf-g17f9L88YdQ0fqowJlLFAjF_Rn2oXQ6TDUGaiclZty32fvvTHg_zVDnLcGFnkMu5474G_PiR9pSB2slLiCOzQyE2r-Hiy9GSo9F7vcxK8XUylVeov8emmSgjqydHRlwLjVHiaAaR5lSuCdmW_mEZ4ngfCmGyg_VqC3wrt3Y3KMmW3JdUmzbTsBI5Oh8=", link: "https://link.coupang.com/a/jUo2bJU2XQ" },
    { id: "compression-3", cat: "압축 파우치", pid: "9148856386", name: "라멜리 여행용 압축파우치 캐리어압축팩 7종세트", image: "https://ads-partners.coupang.com/image1/8CsEKALtZBsTvGm98E7B96BG5KWRpYgCoCZwWPa66NuT4BS2rXqnSiqpwqZXcIbJb3gkndJznBX_qkoCn2LQ5rshdqwYoRLZj9LtYJyw8nqO6J1q0frpEtKmmC27aj9XZJTRSKHhvTRDcIL8QqtoLGvfB1m9sIoYxSANY-vFhnceg_eX0l2da8z7E-AKVUmV_eKnqMgZDQPQZ3Ibwd1LWvM1QhtP0fV9nhOIdmPGzKq2gPHnlmy-Toalj_ZK8vgtldkFJsjpHzGLe4IxyeNcVVnBa6NCYi6N4RcFRcxYiBbgNZrQcqh8sSt9kvFXuKju8z66KRVJsxFGbln79TAu761RSOlPq5YcZhAfji66alGRA6Hv3aVohv2f-pHcF29-IfFIUG0r9V6HwvPWRIa_ro3GRRJB_1m3SsfpvaeB6l27kiPWnPrF6R7FPiNmcS-xocCo0KOt385sbZM9L9pgzAE5IToQczf8Lm2jv9VPKMWxJh1pFc0YnpCwPbGW0I4Hv9w7BazivaetCcoXyeEAIPj1s_-5ZmzLX8tAncwGGPLL0w==", link: "https://link.coupang.com/a/jUnTOZpX0S" },
    { id: "compression-4", cat: "압축 파우치", pid: "9669383155", name: "아델라 에디션 5 in1 올인원 여행용 의류 압축 파우치 대용량 캐리어 정리백", image: "https://ads-partners.coupang.com/image1/jZ4yoZ7l2qPLJsYgjRjAzXt-wLCqLDSFIq40D8poTf--Ovgoyn3V_1renyYQRS_UkbqZbdMWDbI5XhoZ1p6VKEVfBKbeiEcHkapbHpEg2qwlaR9Nz-Ax_8Hoe_TuMvtacFG4vtDa20L-bD9MAvMKynmmxoEp3TkinSmRjhx-9IPp9o912-pusEC0cltdVCeAIz1ZxM86JJODD5wDRCmZpyZ5ALYHp6MXcI3pyY7fn_vs8KOA482AuePiV6uOXQoYaGFChnNlJMJfod7TBnBP50uet4g5nfN_sXvqaboVpiUn3LnIT7aExtVUyoLbEEnhReh3QO7O01Ab9VEk18gpVDPIjHhNjXVudiMWbIKfbZFZd5FHa4E8jv1SJXsKCONw8Uu_NbzWsIPGDpAzmb3c6yjz9FMGdg4Bz0xoeOYDsr4jLKKBtXKg_oP1becWvEbIor0eLwm3kn0lpvfwkzskevmdgyofUd1br4KCn5rdrEaq3OFeS5NF7R5t1wEDDl0ZI9eKfYMvWSsKUmp35DHTnLf41mJwOBf1", link: "https://link.coupang.com/a/jUo2bO0yse" },
    /* ── 멀티어댑터 (4) ── */
    { id: "adapter-1", cat: "멀티어댑터", pid: "8692736856", name: "지티스 35W 초고속 여행용 멀티어댑터 2500W 고전력, 1개, 화이트(GT-350PW)", image: "https://ads-partners.coupang.com/image1/oE0bP5RsT0_Ovxv-oASR4U5o6w-7Y2YI9EPyH79diTcctS6c_Bh5NxbpJvVQtPgVeIin7ynxIr8IU11wUMDXqgObH0zqw6-VfuPjoUep3IldfIStDEB3qgZP725DQaB-EZhOtcuqZdSSm5l7ndxXHqExlSip32IMv8U0LO1FTw58TfPi0kBLouMnl4KReKC5qwUUm4TAQn7oVSiiGc0Q_wp8-BUiI4SzunHBHs3y3itfLHN7TtNv3mZwxGwJxvko463rByqUHjnx1qOaZcj9L182AZDgusaEEQ70q9inLvqvNgdRRuiowdsigKqP9mceR3PuuLEUkMfAEZyGSGfk1CRYBN1gNLSNEwlRIgKA5amY8vfHKWWncVOi1eF_YKL-ceQDDXlPLzubYa7xzr2RpWEGEBGWYeeLUmVkHyi2d0rjXNRUDaQG7G_xefHWsgkwkwFYNw-U9LlaxHYqVGfrbF9OMfLRRx6E5UxGQXY2JCR0n57iLNavOZYsn8YeVlqJmE2NIMXnXDOaw1VJsjOHNPg-41EflKkNR2G3olohmckxlV_urASwv72Y-Nig7l9lJ0HeSNnHNubwExRGfyapbCcbSGic", link: "https://link.coupang.com/a/jUnTPexhls" },
    { id: "adapter-2", cat: "멀티어댑터", pid: "9689710566", name: "주파집 여행용 컴팩트 멀티탭 어댑터 퍼플 S AD500S CP + 하드케이스 세트, 1세트", image: "https://ads-partners.coupang.com/image1/N3VsKuiPxtuGVctjNzwq-MKDaFFDeH8jZ0iOZPGQv4_suwTzcGKRkauj5ZhG6UINhuvUgwA7JdbAmXhKlIDPSD1_lOn4BKk8rcmouc4fx5m8rypivzSpdcwxICMWhn9MTTzIrqiENR1Oxmatt6VZFnApy7hHXrF3mEM_lJIqfv75xgXbuzLpumsXRwn7RzueY00981zqhZR52dO4yH1SPua2D4xq2NNAy7CXpCl5aHJgDmn6jOlxwOuJycFdi2OaKt2El9nf6WfEBVMMXrnPAcC6EgHe1NTuLR7FIRJH1WE-Uyxl721HEOmQUez7gLuO5CYnAWGWKitG_twaJbdgr-6edz-TkBqA3BLgj1sejoPHGMFhsIm0Hy2mbceRvVN8G8xSCYQc8rLH52Y6t4v_P3eIK-M8q0MK9uROKcOxLD_eqeA7EhxPbfmH-ejQ7HXOfcPTxI6bIm0Fwj2_6oU68aNVz1HleXWphWkoV_2Vxk15GYEfC87QQwF4q6UTb74C9KcPTBArhjPceZ7rCxAwDV50MLKMY8M4qSGeRw3FBL2kcyiHCwZHrcYEbrcGwPNY2je8bcE=", link: "https://link.coupang.com/a/jUo2b3dLOe" },
    { id: "adapter-3", cat: "멀티어댑터", pid: "9042484303", name: "루베아 45W 해외 여행용 초고속 충전 5포트 멀티 어댑터", image: "https://ads-partners.coupang.com/image1/Yulh5KHNH845DbMcYkzPnxqGQOYAbG1XC-aJhlw4OmScfamAJP-jZ9Fak5FQ_aYcSbgz7XLsaddBFrY0oU59TuQna6euor8tW5YKqyTY9gnoKCzHzUmwIumd8gp8qw3v2l2JW8NFW5DtAydR4M_4FaVK45eFAfFENQZAJgagiY9SYpWaTY7_eWQsCql5k4H4vdZDBCwubr3VpV6VJkJmzuO9KHwJeNNMvN1syqhj5GYIG09mC3ONQyu2YQhmE-p2_dr-PwpM-nXs11thBWw3XrBhIBM0MD6ZQvAEMCCP8h4sqven8CrUn3zoGin7BKqOPEaj36IbwFOlDxYjhC7bX33CaXma2EYm3yJlyqEwyb0fIeTMH6ZqwoDyAfdMz4GBq3p7xvv7ZxT29CeIL_PUY_yOMjUpgg8u4f0zx6HMzbudUgMPk-FAR_VnwE03AG2jWCyqs4M6reJWCngk3z9XZSe87mPy0UOYoJHJfr23SE-E3C3lxVYYMYZ5egAz2nldh_W9I2gn6dSwFZKqRA0E5zieFwDQujJ_8liAnWMmqOnYr4HEuWdItZdppnDTIaFpvGi30Grp-rz0LXUAjjx2pmO9ucWb1xxoDKf8ACdc", link: "https://link.coupang.com/a/jUnTSXTDcO" },
    { id: "adapter-4", cat: "멀티어댑터", pid: "9783339525", name: "오지렌 미니 캐리어형 GaN 초고속충전 해외 여행용 멀티 플러그 어댑터+파우치포함, 블러쉬 핑크*OJXW910-45W, 1개", image: "https://ads-partners.coupang.com/image1/2mBBcxg5Rty2lBS32h_OZgAumWwuuCHADRXNK6GA6Y_6E7RCnl3H7dkoXqaswQ7HMqrUdOc1akhq8dj70eSsAYSRG2GtmIpa7SbrhRwzjWtRoga2Q-3y4XRUeX5lNMHVuritYIKV2pF9WgtfCefpn-wdlQgCLgzOx_3Htqx1GEKZRsgcg_YLnLVXuI8SkSpTt9NBxw8oL4PcovaSediNlZK18jkhrjmIBId8C6cWs-2atqyem44Ay26guAsVghZYlh70VUDHsOA_WS3INI_a_6S9Zqcw_6Mx9t-1QEMwB2ntt1cp7xL6piKQ0FyjVAFJxW_cPDBQsLFVY3UmRL6SzMs2u8qoFx9IyQMGErMnZUmBvmLmHtfi-DJZ5hss5AUl8N_KEzzp7I-uwdvre6weIwcXjQkrMwPTMBrNXrEbJIg12JpdyAV3ZmSJwcVIrLaBy574utPsnUdr2ovfNUOFvxvx-AJREjIDCSzr9Cs5o_Ih_kZ0mM3-9uFGaRLuQ5c9xAFhTCWIx-DaAwaqMZU8s6zbts6XOIgJMP1Grbt0IEswkImceznhXEISx6Eww5GOKBPK3WGPcVMWj06_F0ELgPrPvIiz", link: "https://link.coupang.com/a/jUnTS3PV5o" },
    /* ── 보조배터리 (4) ── */
    { id: "powerbank-1", cat: "보조배터리", pid: "8866938775", name: "유그린 넥소드 릴케이블 시리즈 PD PPS 대용량 165W 고속충전 보조배터리 20000mAh, 그레이, PB726", image: "https://ads-partners.coupang.com/image1/sbEgtHiz8O2v3amksXpmhmx19IQmidJ1zvt8xNXmfpHffUBje1Q6VsmBdgjj8--vn5fl5KBvb-aar85XHJ1cMSqmGUaeLR37nn1O8QGto9fKHDMMN0DGFTtZMj4ZYkiG4qE_ubHhI8nZYH8iTf_xkigZgPJAhfedpAMAnRE_UOQR86hJh7NUT45ilpbzxGqcX7EC8RFDZgATXbIJ0uMdU4dzK3dKTKiP4ibskU8GXPTpWAShVk4Pw9QX17ExKb1fC5-os8rTJ-Mqi0HR3WcGyq7DM_1MagHDs_qLuUgi1im-dqTylynkT-3d7iRU0VPPMTxaNw93EuYYFQX4aYhULBoS3Ne3Ctm1gUd5QozhqJTZgTVKHSBZKJLDlBJUGu0pd5ZjUP2c_NmAfGR0435KuLIMZflZ-0fLlXRYUzCwZOvJJHh0QoP2JAPBm_88u_kFDNqFezbyzYiTz-7Fpofict1-G_VTRB_i9orH3XTaykXjTYqQGOlbAWcoV6OniLJLLHfEriZLy1c=", link: "https://link.coupang.com/a/jUnTS8iWJg" },
    { id: "powerbank-2", cat: "보조배터리", pid: "7463762390", name: "보바 22.5W 휴대용 보조배터리 20000mAh, VA-121, 블랙", image: "https://ads-partners.coupang.com/image1/6e2TJQf9q-mghT2Y6d7jmD8O63pPp0-YjPENYVlyJzpqQi49MA1ndu24AWrGrfF85d0ny7h1fW8IEV0RlXIeE2YT4zal4g_t2Xn5ZmdX8vIp38mLgHXnIRy01S9eNPlYD0um6VY04Kg1rwoLzTpxF7WR38XhvxTEB0wl5msI34kfv52KLNEAtIB4B_BqvVmyO8NGKgvypAnfSvEYW0UW2Fo4rXr6oRGZ9BQWEA76ekX5LTTcT545pi_gI9PcA0nlWb7x_ozs0zVAGZFOxoocFlUNkhoGjo2T9dbj9syBC4cPJ5uzaYOHPkFd2cCChNSQRS4XiX7qlexTONiAGGH_nzhgDvLVgnBfPd_v7D7j-a5gCBGRIRZtradhFN2qdgyMEvhQ9127_kFBO1BH0CfoJleyhINxz9LfmibmzHJe8nl8TFDLyPtOyTjX2hRH9HAG-gHObGUwHI_KrEmT1NlHn3BzILtYVzH5u2WseAN0CUGnD8SgrBQVmJwUE7whBkYfwKIIEPwVdyY=", link: "https://link.coupang.com/a/jUnTTdNauq" },
    { id: "powerbank-3", cat: "보조배터리", pid: "8019765127", name: "바우아토 포켓쉴 고속 입출력 케이블 일체형 미니 대용량 보조배터리 20000mAh C타입 애플8핀 PD 22.5W, 단일상품, 블랙", image: "https://ads-partners.coupang.com/image1/OiOwjpPyZmGGyfM7Opg8dST_EKouN-X-80Caq7PgjIaeS2RSgW6yr69dr6toNzNF4T1UhZaduXfObgOHOLvMqXK3YBNwAqbcPJLpj2LGWV3l_yHttLPvXwUO_zImM4dZ9nHUqKqVFGPujDjaiyBsJrRvO-g2O0S7AOC5cMikBIDSaTprp_IZxLClevmbWPnjE5zdh4iG3z6EmkiyfribPbKC8o0T6I9Q0WPKJXKfjRTe5Wr6ANZoUYSQV6VktG8irb8p7ChW4Ez7cC0rJ1DueQ5Z2Y-wLJP_OSxXUOmorXwI3IqlO4kuBrcIbikwXFqxwKcMRDe8WLk17d_CU9ffy5nFFYzQV0b29klMlINDANXLa_GsZDtUAQOP-Kox-IMOxk6cq1QjBl4aW--s8hlWVuzJQqu062Zj3R0Uu8d53YKL3EhIUwJV5T4oTbpZw-LMV9a0KCzS98ccABt-3s--PR83eMmhXsNi72eNqZGVGwLvr0XX_aXvRx2MAZuRfxYWQ3CnXiudEA==", link: "https://link.coupang.com/a/jUnTTijtIG" },
    { id: "powerbank-4", cat: "보조배터리", pid: "7925483056", name: "팬톤 PD 22.5W 고속충전 대용량 케이블 일체형 보조배터리 10000mAh", image: "https://ads-partners.coupang.com/image1/MWglFNx268fZEFX_MfLo8UWyXEYdC4eWSdqK57-pu8MuyisGafTKQesnpNu1b4ZIs8Hx24RXgoochZGV5WK2DunwIvfyKzxdcscvvR7o78vBNTLW73_y7Hpy0HlzevQegkle8lN-FUZ-HGtpHpr9bHzYtT9iqL8Lkl6X1Ztu8qJJhLXy9c6Gf2MmNqPLbkzWlmu18fHC1fJiSN8vd6dPxAqVZixhI5yXW8uOGBCQCq1AvCqR_cw-nLii3i0BDQNdG4WDrbqaYbcodHh3OznIbusHEXjzVtTcz26146K48UlX6HzcrF2wl7Pgd8RuQT_xc90U2fZHxT7fWhbKWA4Z1BXaRAsFRmE3PoPMMzGC6DbnTLWOL6O5e7OFdI5JEmixxo0GPuKRKo_ga1qdrG-nftiaZSjYLCi8o68UlSPKbGNivsUGl2_acLCd22wn6EHCKOc03QN8adI7NJOvDf5VrHgGCc4xUlN3wcawu3STg98ayD_f2T_IlZm26JKRxeqyXYxBu-DPCZTTVMQeAUWXMInYr5FqUmYQB49ASBDDDV0Aqw==", link: "https://link.coupang.com/a/jUnTTk4TAa" },
    /* ── 목베개 (4) ── */
    { id: "neckpillow-1", cat: "목베개", pid: "38168941", name: "킨톤 여행용 U자 통풍 메모리폼 목쿠션", image: "https://ads-partners.coupang.com/image1/RpwtSuZh7eRd34WcRtL-juKLSjNX9OdnCzzT60uUa3vlmybgO0K5upbeoYK1BmfK9R176wU3_5TLn7S0Ox4xpYl_zR6qOs0rB7ZECx9bDvm0RIGImtVm3UPVumDPmHcFzOOHBKRxEyFOSS9ih38MHxZeb2dzz3U2VOHO3bnEm7HfFHW1hNozqfbCrxyMJl1w_kECEJI07jgR9a06d7-jXU_ThErxyYpgDP0Klz9BJdFpbpuD6SmHamNnbPNeughhh15KBYcNFojDfJ0kXSB0etxr-LcWFOil8JD92rg7MNDuOnih5LGfyA66DIFQ0UOKxfGsQO5G2AgTT61VsHU5iflSc_wjmTTyfmwoapcT0t-ZephWpqUUwZB6s65BSyAuxczGEu4QdT53-9ROfU6Gv0YFE0dpKx7080wlLy7Scf0ghQ_t6gkmpJiRq-S2K1QDkBOnZJ1D_nQ3Fh1dnkaLzn0zxZTf8XjQrBRSP0U3Tz4YRINJUDRfcdLcVDeHU4dh4KBR9PQbwBqiT0WeOKKUhg==", link: "https://link.coupang.com/a/jUo2bTlTRk" },
    { id: "neckpillow-2", cat: "목베개", pid: "9244534005", name: "랑고 휴대용 올인원 메모리폼 목베개 멜로우 파우치 세트", image: "https://ads-partners.coupang.com/image1/FfOnlxRay2JHyb4BFcCjJO0j4T01Fe7d6hZ1ahmICCuuFVvnqyaf8xGVMK1SEViV09UD3NKljeDNOJIZbZQSU4J7DxupqKlcOvyVL3svpXoHgTSIQHK22FBwnaxUs51aMV-w9v0xXj3U6GzHaRv87TJbthzA4E1h7ME0l2tWN0jasD7--gyuoK7zH_VXHL0Rv3tkH1qK7DlTOSf1Mk0pS4v2rvxXReOnAg_UE01VyLCeElxoM8fMlSp7xr-DgMyDkciOVVjzURohkmFNT0C2M_AuTxJu527CbbDsv6rv5kRMrCrjYOcSNY2tSWDklgl_qJS6Z5vWbVdNhCb9zFKHOADbGD7wW2klo5nGU3oKdKRSrLQHKcaS3IhJwlb8TyekxlOZ2OxLUQVFZx7f9ECvzPe2KmQEETdsVny0sakTq9iWq7Ele6ZKHKCTqujX0XraUtymF9ioXE7c-cNcO2g1SlMWnnUZ5pC3QIaNBT495CkVPxJpbx1VejLIVP8p5sI0CGMPqqvIyY8nAG93o6jCxpY6xk1S30ce", link: "https://link.coupang.com/a/jUnTTvREwC" },
    { id: "neckpillow-3", cat: "목베개", pid: "8965909656", name: "NSION 여행용 목베개 휴대용 U자형 메모리폼 목베개+파우치", image: "https://ads-partners.coupang.com/image1/yjzZ-FiwcRBr4GZxylW69MaouM1gPECfejw_28QfIPRglsXXtcOqBN4gLBYrLjdr7rWZDpiULRQkyghvBxMkC-w2Q-6KR0bBzloj8VXv6bNf2IgbVo-PU9kul0ioZyCpfGS_eV0hMC3Xoc286AZfV6FJlVTrTtpToc7GaKaZQNQDKl7syCJHM6iEo0JL6wTkCxCsw5PQKJW9XdAVB5-glRNlfnE5sERy4ic0w8oOlrePwXy2FC1CcbVnASHtfC3PL1-CgxfGOZsoL4im0VS4MnmXQaV4PlpujwsAnbmPr880NMI8s31XhGsz4SGa-cR13rQM205iunNHTfx5mBB4Db-3UxpeFqiQA_iIrEtjEGC-gci56t8VcHkvkK9iuNt3Yov1iA3FP6aHrWphHDzueyC0GLOx7cPcOq7Ck-sBCG0KDkuTvANTVLhta3_onu4C6SL-wUKi0iueyfY9U2AIm40qrr1E_tyjBKBaDJ7z1_g1Q6fUZGezCduuq8XVITGKIj0V3rkctAQgW-BI9I7lJuZ0OecWhBli77bV8vW9wG-9vY68ZyeeqWO-kb_IyFfJNOyPgBI_HRqe", link: "https://link.coupang.com/a/jUnTTAMF1E" },
    { id: "neckpillow-4", cat: "목베개", pid: "9133546850", name: "메모리폼 목쿠션 비행기 여행용 휴대용 에어 목베개", image: "https://ads-partners.coupang.com/image1/JvHhSC8fb5Onk97sJsF0WOBmGC6gmR19Um97XAkvzKiibsOTZMt70CbvWn3RPnv-IYrPGb8maZX7zUSGZvfKza8R78l6yRfgDpx9fv2xxkz6wul1FYtZi9Oxa8aLXxo-301ifxHybOUVedmsJZR4LUJt0Fd1NP-gRkSxaTzHNJTQIpcUIB5btglQcWoKm_qPqWzdnFILI4cL6CPFlaa91ts7jfEeHKb2-ZKN_H2-ueX6L51QdKpGHzGtSiteGCluKq_WRAAkSWQtEhYYqw5a5I-42q35vxbg0_1jlQnER0LD1cgeYWfKncNGqmfKKuUoB5zZozRlxq8Epu1P5wNMG0QmkLj4mX-eAdszQqf7sE6b3skBlMipGEIuWRs7NUr7FhP2ZQ8b4p4uEIOohMBbpbTsEimy-i8qv-5Q34aL57GT1XLZEO0RxUP3JaiJU5JGyy3JDW3DDB4jL1ro8Q7i9bM2d5_edBWCQmRMHGeaGE4kzM9mTA1mAQjUWyPVSALcl5FUgECZySEMzqppEjNbpDm85H9uFY0W_MEZD4g25Lcfs1E=", link: "https://link.coupang.com/a/jUnTTEaAJE" },
    /* ── 세면 파우치 (4) ── */
    { id: "toiletry-1", cat: "세면 파우치", pid: "8932128000", name: "에스픽 젠틀백 남성 여행용 세면도구 파우치 세면백", image: "https://ads-partners.coupang.com/image1/DHhiqv_SLB-jAeNhDPQ4FDbipuH_D--oh6Bc4GKX3cKHnqqzEX169DY8Yp2ndB8kQJZtd2wSs4joJmmdgaCfILymeS4h93idKiPlYNPesvw1qGLgB8k8MZjywA4QoQISxJfWUwboIdQIcKBTb61UO5sheEzZ0QedyVlQizT9_J2MCo7zzSTtd2a1ZKF20xYh8nqE47K-UrMNIbIsXSN_7Miz0oAZ31ZulT8sqEfg2gA0jODqvIDCp1Jd3NFnk-5ll_mEtLbUtVe_zMotnP72eDDOFcaJpZVFE-46E3zMteMBboDYs_FJdQuWLQrAjqruBqdkxZyVS1g-mcEWZWeIR55jiH1Ic2wiRDjAPa_7OeMMF5Uk6_CLhrsdJKidd76t48HQL_SyHazMsrflboxrPq7FynvMLUSxIJJxbk0GoODzQIUoMmuGxmlbZ9iLs7BkUALKs-830Evon70ZeciCIp6_9pOHFkQ-rjIZIsHh7naCvV-vwPekbrrSsr461AYipTvoQDmDB9sZu3apXCBJIPREPALK70tG", link: "https://link.coupang.com/a/jUnTXjOS3o" },
    { id: "toiletry-2", cat: "세면 파우치", pid: "9655056381", name: "데이엔 트레블스카이 확장형 행잉 워시백 세면용 파우치", image: "https://ads-partners.coupang.com/image1/XS-OJMjAXLvW6mwKXUdLuhrQ5Zvb-G1XPTnUDOJAYZxDepmW685bgW5xKhzh-TwaJWCmqmIEGHXETP_EON-uVoDrUy4qbTKdaCWzXhGcAcbnvcz5cPiKKNLTHCPF9ryVnbrUJlhHKWTZNgRzKgOKcSg1Zj9cQIEL67qavej-yxygkyEphkj3EPsxDF_cUXaZotXztDa_v5leIfFVQqOUi4b3SdEwkrppgj9PJh1ykwIBvpa8YOeptS27iTZhsHLBnsR6nREdpxKdn1waQRxB0LEH6RlONmi38Uy-1rlbzQCZ_yGvpgCPZ4T2NI32y20X50PVEAz8N3y5r9v8HCKPEyC8v8DgxAQqE7TTyppE0g-QqjwuHixX6xcKVLRDwrwZ3X5BTBmysuh9OhRe9Ppp9RGWya7FSmketUi7ODUv1OkNVWcdj4IJtg9iJrMUSyFw1o420P5PKxTva6eyWc87dBYlaOkKeCXcxlAW-mVQ1-IqT6A_zd8MAYmS5Rabuf_A3UdiJZY6XDV1BVJRZ31UwsSWUxCic2FJKw==", link: "https://link.coupang.com/a/jUnTXn0izc" },
    { id: "toiletry-3", cat: "세면 파우치", pid: "9874661153", name: "니드잇 여행용 세면도구 샤워 파우치 가방", image: "https://ads-partners.coupang.com/image1/ZajCdf9bhqao1Ls_Zd43FxxR-qSjzV2MxZVNESaWRip4dAoJOa8jBl17NPTcdRLb9m5knb_h290X436hw-y69OOCnxZMYwA4tl4wfh-O4yqIxML0iBQQIi8OaofstxMd-ppZJiKnc4ydquViiuTzUFUqFg5P43nMJJMgaWi6kvc8dW-V-OlWhU9_0_PR0O-yEwuzOglLPhePvGKdGFZT99pNgTmfnJ7Qh-SdM6EOW_fH6Fr_VvBqbbc-rVw5loCJU4CfhjezjkDx5hIErDfXm9Lmhm66c3LXBjAsQNc_KWrON4fadOaRvv1x0e_KZDeM-GBAa_EuMFrzU__9Udm_dL4zYmh3CNuLjjJngLAVjpyu3MwUHF-XkhUIayDgRTVim5T4mW2vbjImO8xYeL3YAXfLIBU6rTdZ8Vda5wnryS3nMDHdIVrSVFQkonSYKX26JWzAMlgfAEe08zOCCgs2_J4SLTe5O6XTNcCkf0ww_HpZNQgVz8_dxfKPZQ4uxrFEs_qC5qLiZMOkjlN2ZQeCJJUfh-qsIs76QWPZ6OGn1VSocW_v", link: "https://link.coupang.com/a/jUnTXsVj4e" },
    { id: "toiletry-4", cat: "세면 파우치", pid: "9847140877", name: "트립백 스탠딩 세면도구 파우치", image: "https://ads-partners.coupang.com/image1/g5H55o86QVELeOrYg-rnptU_BoP30NfJ90mZNdPdKHdbtFV0axLvwMCz1Ho4hGdO_lPfs-2yNbJjjyqOdplz68Pct8EJtAB7C2qI_5X44sTrhqZ8suWx-cUWfBBZV0a7-B1PLntY3iFPTL-xbVc8NshpdBcV0Db6J8lzriQo_KoukuE7pAaLvE1rGG5P7DpWzR8_HuD31dZwB6WoQIsPpeu362ZCVi60K-XB_xDTIJHAVQBIACrLCOFBDnKQzkigU9qL2PVRGW5NBLOMpY5N2P2B-LBX0X_n3IXEAYRHR5h5Z7MTT_ZrNT1koe89zfggGV0ZIG3VLvSwoVOyOCD74OvRoC-ujv0DKEPtNf2eyPJiSQi7UVYcqhbBMQqI-pwELEceFdNPx_Q4owPl7YwjBnAesQziZG8fWs0GHOSyRCrnfOdVZ-1OTGY-3zVwrC1UfN4lptvanZ8Va51PUx_xaVKHQlQPl1re_b56qQ20U0pWufcqmTHBQ7tdsZm1dpos30aC4cc0KOQLMzxIHDE6-2ItnAUP1m6pieciWatmjD_OTg==", link: "https://link.coupang.com/a/jUnTXxJeqy" },
    /* ── 워킹화·슬리퍼 (4) ── */
    { id: "shoes-1", cat: "워킹화·슬리퍼", pid: "7516374676", name: "르까프 에어 365 워킹화 LE3A010U-BB", image: "https://ads-partners.coupang.com/image1/-0EoZuQZWANJ327o-2AVXNLGZ_MahJqFLprz_oKmmuYjmzXv569SCRGwcYNumkT9S_RICwMSTcpmf1vv_eFuEWvOiAP4QqTn4prnCgFaUuBNCT4OgUd7q0PA-90KEXNwcknenuep2CSdTaTsJrtTITxxDyhRJX0t4e31qkyBjRHsERpQRbZMC2Fq78cdSVdqMktjjl-NLvsH_jN7ydgO9sm2GmBI0YQec7_AmCCG17FOh4pv92B_evjxMyOSoXm851Afo_NVsKuvwFb4WFoIixEbnkr6YR7M1938gIFUGUXApG9O69chQsDBSM47LmDP21g4_LlplXthn0NOvBWV4t2JV1eKGOUkuBrmFxLG9Tq3xIgRJpn4UzufBcTy5wW-PBTDPJJY0-bPWDENVBRO_NUADhRSi8ANa8CqsFZWpK35qTrHC98bPdreCs-QUojEKN5yDe4momATUz8XHTZ9FT_iOizW3RzhTU9EYgOxlg71lGhNcWAF8kNLqGRiPh8-WMMcbL3XF4wnXOdHEU22yVqc", link: "https://link.coupang.com/a/jUnTXEKDe0" },
    { id: "shoes-2", cat: "워킹화·슬리퍼", pid: "5563046362", name: "유세븐 남성용 다이얼 운동화 트래킹화 DM907", image: "https://ads-partners.coupang.com/image1/7PTzEV122difzaun7JigZuUDlIoRHUDhNNME0wFxlqrqJnY4hcmElsiza5DR-d8C3Xje0rnWs3mIczYQzTyCikvdb_QsTwJYH2n1Pzu4CH75p19gwg6olFlXmIvtFFC-r2gRB4u4f5r3CkSSOoOaykesWjHD6JgOOnQFzxqk260XYYqP424KbMS7jQE0JJt1yO4V1bTPnBPgN57raTKzJ_HFipUHnr_EkVB6WaQetphPHtV3kCTbk3iFsTRLq3mlyo9rzwPyPyFOpysnyLTf_9k1F1MNtrmqWi1OlVKCgnMdmeQ7-su8q7VZzxZWlyQoawyM9lVi0A2NIj27Y83ahx9gkqsRA2eGtG4mClA1MCCQArDCxnJ1U81m4tqjb2OVKBpyoIbVZPgo6FojcRcn71uJ2Ht_OQZtoqm8iMJ7P8h4NAFGMdj5FIzcQZy1tGwxB7JCE_9MHbzQ0a8-zWhTlKggZqrmEM4Vvz0JyxSVzf-IkUgdH0zRZIKBYtvn49mZMnVcJnnDO3mtct4S2F2swUY=", link: "https://link.coupang.com/a/jUnTXK5Eom" },
    { id: "slipper-1", cat: "워킹화·슬리퍼", pid: "9736686318", name: "[1+1] 이로온 여행용 기내용 슬리퍼 접이식 휴대용 실내화  파우치 포함", image: "https://ads-partners.coupang.com/image1/lCxupQcxrTIWZ4uGlA0F6wSRrRjC01NC1gT_WA3jBk7qQ-r3DMc8UODIvQcyw_8oAqkblYGr8kLNVe2fgg2QCGoU5YDKsJWIRDjVV-4H5_T76Zt7SQRdCclPX-PMta1bUuRWOfQdVz5HhnBP7YqPu6miziiJvhuv8JXyirkKYdxfxNw4uEvctRRBcPsPNgN4K8yExK0OwU9dBZbNQsSpUCwxt9YQy7G2PzalgMs-uH2zxoN9VwyOvyeDV2D_B1C67dzCkVK9Vu9o3OqICHpzuxnTRy8VMk1ZJMUWyW7u2_fJ-ngcTe1WnP3JmV9mfMxSfD7cb6OwzClT8_2PRdu8XzCRqruSn0daGady5hlDwtkGsslnmR3JvH3AKe-dl8Jc9yAkLBS8QZx4JtHDCfIDuAvr7TB3pZnClpoCJvAtf-ke5BuuCdKyi400lRTXMoOgcngIXX7xgjjbsIChuz9gn01lur2BsEgVPpElkLk7TFzlOPN1iolZl9YKUK5J4V1ZiL6Y12Kt17vhmEiDb-9DvOyZMG6UIf_uKYNV14V7pGyAg9s=", link: "https://link.coupang.com/a/jUo2bYAlrg" },
    { id: "slipper-2", cat: "워킹화·슬리퍼", pid: "9733834522", name: "셀담 가볍게 쏙 여행용 접이식 미끄럼 방지 슬리퍼", image: "https://ads-partners.coupang.com/image1/1CLbxCA5aQnlrUJ-1AwiSe8PXw4o4qXeu6CqFseZFO1u3U-Kh7j8Xqij_vUVixoW6BvYUAbwMcELNQxCNADAZmrER2EORm2a10lIj6Ce7esxTL0IFH0kMNULEShC9QBCh8dh2rrX9aMTAkM9alCPnLFAt4CnsVeSqBKwFlNwxhPd3DPawwa7xy7OBQKzS_y56yXMueAT9900Urjcb5JbzdYBsYxeol_ElLTxGHlUNdAG9Q04xqRQ71nBVwGGpbQhfLtIxSgwGGJ6weHM6VrGOO_SKIZQWhjWqR9BNFQ8Prt27HHDxqmO__oypZyZ2005TtevJa6u70PQ6uND2ICTtLluWpYKK5bFZ9S2iLivr1eE1EbL_d_k-hOq3JIURLNmIMxjEj49FKdTaY2QPZuqTUQySXQVqAQ1A0FeFIYNrz-dcNCJBg-tgfo29aIKELw1XKluQ516IXbqC0a6LBzURz39SZRGAJGusJ_9BSQMCp4m-m1eUbEzUySc3CNzpBaJz1ZI5wzt3q9UiFURHI3CctCaILflTDfeY1LLO1PhNK-93jtMpYAmey-nWa-hTgNX7O-t4kz-NiDpywpOz6Z7C4-7wg==", link: "https://link.coupang.com/a/jUnTXVAOcK" },
    /* ── 겨울·기타 (4) ── */
    { id: "hotpack-1", cat: "겨울·기타", pid: "9670451408", name: "코멧 포켓형 손난로 핫팩 100g", image: "https://ads-partners.coupang.com/image1/ePmKjprPfJUfQD-4eMR-nl1b2ZlLTXzFszKjI9VkoknuY-SwaozAmzAQEy2h2XpkUNb-xnDTKczXLp5_QhEOmzI1VxNNrt0_huUZb8jHS5JzsgR4_D104_HA0oyQQXksHCM08WK7zbaETM1eOtlpcYODSiQi4-UFiVXQKvmn-yBPgrLioEGac919N4Q5ZW4tZ3pWjEj7K-tMZOOK7XkKPzR6Hmv1aQJAmvDqOlyb4GWDIHfkWp4hU1ol6A1KKSUfg_oKMhi7KzOT92lMvbM1WUgW8FkkbQVvVPfgHXye9gcjJR9mk_1Vd_tIEXHZCvEVo5e-bdVdTOYxHxVTaUouz3dAj05FxVDzgW7XhKGcsnajZfnGKjGn3-WHW1LzzYA0V90VJun7pi1GCPkDqLHEzwggaKlSqy7RaIks2-FxV-Ltuq5zSo2Qz6m55SvziClEqClrS3waS6pmjpH57E2RjmrlAqmT_-9akEfjz0oR7X0qvRLvtncRnaEry4eReQasDEOCq4ZJWI0vW6-9Nrp-6Ij4Kw==", link: "https://link.coupang.com/a/jUnTXZgj2O" },
    { id: "waterproof-1", cat: "겨울·기타", pid: "7285264053", name: "로랜텍 IPX8등급 스마트폰 방수팩 4중 잠금 스포츠 암밴드 넥스트랩, 블랙, 1개", image: "https://ads-partners.coupang.com/image1/r0uBNLpEyclujA7yrxlsc0avtCvoIdar6QVgKhmVexmNgfwSq1wH4VoT4Feqbf0HchPCyd2M2pzDibyWAlT6_R8nnqazpCKIH_omSPEdjJ_HUf_zPrhr7J0gxThHppp9eRHbxZt-9MzcD7kbtokan-D-dTwiThoSh4vIWFHdOpXsqttk1FEfEH-sVV_OnJoKHxyl_oJMomfOlPlwFHe3UWCS82wMSph73FMdNuJlYox0eZ4WpSCQ03_jciFkIyKvioiAuFnMwSFqLDRkpEaLCA9Z6PREgaWj32-x3EfEf9-reC6hZl5o6Y7f82kYx-rFJf86qCCeNZmpcbXW0LdiipSkFNCS4c8Vm8Fz1dQ3QJB0cDot_OyK9EeizHKAYuZqw8Z5lcGbGGlplYEdEyd1ix_SInr7MhgSlHqHElePTo5w51IAxFOQBOBFpzTtNPD4HHa_AO7AR04E28tBAwWF4fxdYifE3Q1r45Tw9rsthZC8zZT4hkA8yT2H34dqQSTcyngobpUDxLMA0kmTuyZlpN74mbonJNAf", link: "https://link.coupang.com/a/jUnTX3JkGG" },
    { id: "umbrella-1", cat: "겨울·기타", pid: "6522962847", name: "코멧 UV 99.9% 자외선(UV) 차단 3단 원터치 자동 우산", image: "https://ads-partners.coupang.com/image1/UXL6Q_n52LP1V8pRURrFKLAdpFr9vEAtMAPAwah4DRhhPA54b8xszySRyXv1iaYYmCXAkZrNfSSw49aAGjIKgIvtsm5w3DxG202nTDLLW8pKNEPpzDSCcW-gvX2Nc1FFgy1v2SuGFzlqfy2vaExR9Nwf-Kn4kXs0KhnMs__oiOqDJPvzrrFQ6tJvB1oGs8htoxe3X9CKdOPlgOoGi3pl9DX4fPVv46fl7JIe0v0tLEevrnb5kEZsu2zBlg-uBRUFMhNlBgkHjTPLMggE_4X7xjzV7CLiMLbqx8tyU6qbX-cYYLuKwL0PG8I781kxFzreRvqjmeHBP8D2aK2ZlMDGDHHgeKMtUXbOI2OtOfimSOieJvG-iwEnWnT7SCXOspX9WFfWHOGdfbZC9vHOrEh1h5jpPicNbOjZ_EHm0Bblro7ePrx75EoYVvUKBupybzFzVmQhcwtuw3eVmNpS3ZeE42YIFUOdwOqV3WeGI7x2VmGuJQu8OH7BBfy0iO5X32H1svHET8WOwOc7rQbrxksgBVMF6yoz87I0WTJEIRFfKZpzZkKdVD9SiZROQvplzHZi6VuzeyiSeoSUrss2vHY=", link: "https://link.coupang.com/a/jUnT1JWPgy" },
    { id: "scale-1", cat: "겨울·기타", pid: "80294222", name: "칼마 휴대용 디지털 손저울", image: "https://ads-partners.coupang.com/image1/4hbQZ1V7yR0SwsKF4jXZgZ523chuZnSjqM9oOOK5iD1mhJbm4d8ouOOaNs7JosJ5O-SSIPmeUVS0HuurthGZ1uKyI2OSZtKf0ZYqVVcQIzTrxFfJC_eH0hCaBaiv3gs6n1Hbl7CH7kkQL73D4s0slkHEIURDGXxWHiI1hx0cq1OamAnDCl0Qc4x70d2PHbMNiibZmFppnULRcORFmxngmi3WDI0cbdJP8YuAxXHgubf5Lz4fwi3RqcfBMfBm8Kv_kIEOBaIMDVAMzQq3WokkW_Glqotwu7sJYtUEd16B7oU6lgdbuwcaTC-bZi91b_eSxFRnAhQQs0PxSOWBYNYsFp40SIzlUmSklgyTeeBQRXjb1nOlxGNWLtNFSbWbi8QrXtez50Xepks1CFgSAxZ1NA5b8tSe_Nxnn6oY1sXXK50GlHi67ae4ESv8xy5eTSurKITBEyN-7driOG03E6kVdg-ObRc_IaKiN9J6XxAqPCyZWiv5Yb85ndU5wcxJEWmleYh8R-rkbG45fkY69ltRFGJ-mywr5V_vCZyBnVMGG7jjiN9g2FqfjQ==", link: "https://link.coupang.com/a/jUnT1QzrxY" }
  ]
};
