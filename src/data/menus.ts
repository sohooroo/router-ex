import type { Menu,Tab } from "../types"

// 카테고리 탭에 보여 줄 이름 ("전체"는 모든 메뉴)
export const categories:Tab[] = ["전체", "빵", "케이크·파이", "구움과자·디저트", "브런치"];

// category는 위 categories 중 하나예요
export const menus:Menu[] = [
    { id: 1, name: "우유식빵", category: "빵", price: 5500, emoji: "🍞", color: "#fff6d3", desc: "물 대신 우유로 반죽해 촉촉한 식빵" },

    { id: 2, name: "딸기 조각케이크", category: "케이크·파이", price: 6500, emoji: "🍰", color: "#f3f0ff", desc: "부드러운 생크림 시트에 신선한 딸기를 얹은 케이크" },

    { id: 3, name: "초코쿠키", category: "구움과자·디저트", price: 3500, emoji: "🍪", color: "#f7efe6", desc: "진한 초콜릿 칩이 박힌 겉바속쫀 쿠키" },

    { id: 4, name: "도넛", category: "구움과자·디저트", price: 3800, emoji: "🍩", color: "#ECFDF5", desc: "폭신한 반죽에 달콤한 슈가 글레이즈를 입힌 도넛" },

    { id: 5, name: "크림치즈 베이글", category: "브런치", price: 4800, emoji: "🥯", color: "#f0f4ff", desc: "쫄깃한 베이글과 부드러운 크림치즈의 조합" },

    { id: 6, name: "피자빵", category: "빵", price: 4200, emoji: "🌭", color: "#ffede6", desc: "햄과 치즈를 듬뿍 올려 구워낸 든든한 간식빵" },

    { id: 7, name: "샌드위치", category: "브런치", price: 7000, emoji: "🥪", color: "#F1F5F9", desc: "신선한 채소와 햄, 치즈를 채워 한 끼로 좋은 메뉴" },

    { id: 8, name: "크루아상", category: "빵", price: 4500, emoji: "🥐", color: "#FFEDD5", desc: "겹겹이 살아있는 바삭한 식감과 버터 향이 가득한 빵" },

    { id: 9, name: "플레인 머핀", category: "구움과자·디저트", price: 3500, emoji: "🧁", color: "#f7efff", desc: "달걀과 버터의 기본 맛에 충실한 포슬포슬한 머핀" },

    { id: 10, name: "애플파이", category: "케이크·파이", price: 5500, emoji: "🥧", color: "#FFF7ED", desc: "달콤하게 졸인 사과와 은은한 시나몬 향을 채운 파이" },

    { id: 11, name: "프레첼", category: "빵", price: 4000, emoji: "🥨", color: "#fff6e4", desc: "고소한 풍미에 굵은 소금이 짭짤하게 어우러진 빵" },

    { id: 12, name: "브런치 팬케이크", category: "브런치", price: 11000, emoji: "🥞", color: "#f1fee2", desc: "폭신하게 구운 팬케이크에 메이플 시럽과 과일을 곁들인 메뉴" },

    { id: 13, name: "커스터드 푸딩", category: "구움과자·디저트", price: 5000, emoji: "🍮", color: "#FFFBEB", desc: "달콤한 카라멜 시럽을 곁들인 푸딩" },

    { id: 14, name: "바게트", category: "빵", price: 4500, emoji: "🥖", color: "#F7FEE7", desc: "겉은 바삭하고 속은 쫄깃해 담백하게 즐기는 정통 빵" },

    { id: 15, name: "딸기 케이크", category: "케이크·파이", price: 38000, emoji: "🎂", color: "#ffecfe", desc: "기념일에 함께 나누기 좋은 달콤한 딸기 생크림 홀케이크" },

    { id: 16, name: "아이스크림", category: "구움과자·디저트", price: 3500, emoji: "🍨", color: "#F5F5F4", desc: "우유 본연의 고소하고 깔끔한 맛이 느껴지는 디저트" },
];