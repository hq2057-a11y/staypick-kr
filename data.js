/* ============================================================
   StayPick (스테이픽) — 콘텐츠 데이터
   ------------------------------------------------------------
   · hotels : 숙소 34곳 (#01 ~ #34). #21·#22는 2026-12-25 추가분, #23·#24는 2026-12-28 추가분, #25~#29는 2026-12-29 추가분, #30~#34는 2026-12-30 추가분.
   · img / images : 대표 사진(img, 첫 장) + 갤러리 사진 배열(images, 첫 장 = img).
                    2장 이상이면 카드 캐러셀·상세 썸네일 갤러리로 표시됩니다.
   · deals  : 할인코드·이벤트 6개 제휴사 (링크·코드는 config.js)
   · tours  : 투어·교통패스·eSIM 자리 (마이리얼트립·클룩 연동 구조)
   · gear   : 여행 준비물 20종 · 4개 분류(기내·수납 / 충전·전자 / 숙소·온천 / 겨울·필수) (쿠팡 파트너스 제휴 링크 연결)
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

  /* 여행 준비물 — 쿠팡 파트너스 추천템 20종 · 4개 분류 (2026-12-31 개편: 8종 → 20종, 분류 추가).
     cat: 카테고리 필터 키 — "기내·수납" | "충전·전자" | "숙소·온천" | "겨울·필수" (app.js GEAR_CAT_ORDER).
     link: 쿠팡 파트너스 공식 API로 발급·302 검증한 단축 링크(link.coupang.com/a/..., lptag=AF7333803) [확인].
           기존 8종 링크는 2026-12-26 발급 그대로 유지, 신규 12종은 2026-12-31 products/search → deeplink 발급.
     blurb: 짧고 실용적인 1줄 팁. 가격·평점·후기 수·'최저가' 표현은 쓰지 않습니다.
     config.js coupangPartners.enabled = true 와 함께 '쿠팡에서 보기' 버튼이 켜집니다. */
  gear: [
    /* ── 기내·수납 (7) ── */
    { id: "carry-on", cat: "기내·수납", icon: "🧳", name: "캐리어", blurb: "기내 반입·위탁 크기를 먼저 정하고, 가벼운 소재·확장형 여부를 확인하세요.", link: "https://link.coupang.com/a/jMOjbxyXM4" },
    { id: "compression-pouch", cat: "기내·수납", icon: "👜", name: "압축 파우치", blurb: "패딩·니트처럼 부피 큰 옷을 눌러 담아 캐리어 공간을 아껴요.", link: "https://link.coupang.com/a/jMOjbB1ocK" },
    { id: "neck-pillow", cat: "기내·수납", icon: "💤", name: "목베개", blurb: "장거리 비행·기차에서 목을 받쳐 잠깐이라도 푹 자고 싶을 때 챙기세요.", link: "https://link.coupang.com/a/jMOjbTT7oO" },
    { id: "passport-wallet", cat: "기내·수납", icon: "🛂", name: "여권지갑", blurb: "여권·항공권·카드를 한곳에 넣어 두면 출입국 심사 때 찾기 쉬워요.", link: "https://link.coupang.com/a/jUlcCQTP0m" },
    { id: "sleep-mask", cat: "기내·수납", icon: "😴", name: "수면안대", blurb: "기내 조명이 꺼지지 않을 때 빛을 가려 숙면을 도와줘요.", link: "https://link.coupang.com/a/jUlcCU5fwa" },
    { id: "luggage-scale", cat: "기내·수납", icon: "⚖️", name: "캐리어 저울", blurb: "출국 전 캐리어 무게를 미리 재 초과 수하물 요금을 막아요.", link: "https://link.coupang.com/a/jUlcC0Q4po" },
    { id: "cabin-slippers", cat: "기내·수납", icon: "🩴", name: "기내 슬리퍼", blurb: "장거리 비행에서 신발을 벗고 갈아 신기 좋은 접이식 슬리퍼예요.", link: "https://link.coupang.com/a/jUlcC6twzs" },
    /* ── 충전·전자 (5) ── */
    { id: "adapter", cat: "충전·전자", icon: "🔌", name: "멀티어댑터", blurb: "일본은 100V·A형 플러그예요. 베트남·태국도 A형 플러그를 같이 써요.", link: "https://link.coupang.com/a/jMOjbHmfeK" },
    { id: "power-bank", cat: "충전·전자", icon: "🔋", name: "보조배터리", blurb: "기내 반입은 휴대만 가능해요. 용량(Wh) 표시를 확인하세요.", link: "https://link.coupang.com/a/jMOjbZwzyS" },
    { id: "travel-power-strip", cat: "충전·전자", icon: "⚡", name: "휴대용 멀티탭", blurb: "숙소 콘센트가 부족할 때 한 자리에서 여러 기기를 한꺼번에 충전해요.", link: "https://link.coupang.com/a/jUlcDbT9C8" },
    { id: "fast-charge-cable", cat: "충전·전자", icon: "🔗", name: "고속 충전 케이블", blurb: "폰·태블릿·보조배터리를 빠르게 채울 고속 케이블을 여분으로 챙기세요.", link: "https://link.coupang.com/a/jUlcDgWmw8" },
    { id: "cable-pouch", cat: "충전·전자", icon: "👝", name: "케이블 파우치", blurb: "충전기와 케이블을 한 파우치에 모아 두면 가방 안에서 엉키지 않아요.", link: "https://link.coupang.com/a/jUlcDmIbqm" },
    /* ── 숙소·온천 (5) ── */
    { id: "toiletry-bag", cat: "숙소·온천", icon: "🧴", name: "여행용 세면 파우치", blurb: "호텔 어메니티가 적은 숙소에 대비해 세면도구를 작게 나눠 담아요.", link: "https://link.coupang.com/a/jMOjb4SDbo" },
    { id: "waterproof-pouch", cat: "숙소·온천", icon: "🌊", name: "방수팩", blurb: "물놀이·비 오는 날에도 폰을 꺼내 쓸 수 있는 목걸이형 방수팩이 안전해요.", link: "https://link.coupang.com/a/jUlcDrtQce" },
    { id: "sauna-hair-cap", cat: "숙소·온천", icon: "🧖", name: "온천·사우나 헤어캡", blurb: "온천·사우나에서 머리가 젖거나 뜨거운 김에 상하지 않게 챙겨 쓰세요.", link: "https://link.coupang.com/a/jUlcDxtFv2" },
    { id: "mini-hair-iron", cat: "숙소·온천", icon: "💇", name: "휴대용 미니 고데기", blurb: "작은 미니 고데기로 여행지에서도 앞머리와 볼륨을 간단히 정리해요.", link: "https://link.coupang.com/a/jUlcDBWF9U" },
    { id: "coin-purse", cat: "숙소·온천", icon: "🪙", name: "동전지갑", blurb: "일본·유럽 동전을 한곳에 모아 두면 계산할 때 빠르게 꺼내 써요.", link: "https://link.coupang.com/a/jUlcDHnntQ" },
    /* ── 겨울·필수 (3) ── */
    { id: "walking-shoes", cat: "겨울·필수", icon: "👟", name: "워킹화", blurb: "여행은 하루 종일 걷는 일이 많아요. 쿠션 좋은 신발을 챙기세요.", link: "https://link.coupang.com/a/jMOjbOSuI0" },
    { id: "umbrella", cat: "겨울·필수", icon: "☂️", name: "접이식 우산", blurb: "갑작스러운 비에 대비해 가방에 쏙 들어가는 접이식 우산을 챙겨요.", link: "https://link.coupang.com/a/jMOjcaEr4C" },
    { id: "hot-pack", cat: "겨울·필수", icon: "🔥", name: "핫팩", blurb: "겨울 여행에서 시린 손과 주머니를 녹여 줄 포켓형 핫팩을 몇 개 챙기세요.", link: "https://link.coupang.com/a/jUlcDK6pK8" }
  ]
};
