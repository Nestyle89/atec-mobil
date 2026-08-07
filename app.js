const solutions = [
  {
    number: "01",
    title: "대여 자전거 솔루션",
    summary: "대여·반납·운영 정보를 연결해 더 편리한 공유 자전거 서비스를 지원합니다.",
    tag: "BIKE MOBILITY",
    detail: "이용자와 운영자 모두가 쉽게 접근할 수 있는 공유 자전거 단말기 및 운영 환경을 제공합니다. 도시의 짧은 이동이 더 자연스럽게 이어지도록 돕습니다."
  },
  {
    number: "02",
    title: "택시 결제 단말기",
    summary: "안정적인 결제 시스템으로 택시 이용 경험을 더 빠르고 편리하게 만듭니다.",
    tag: "TAXI PAYMENT",
    detail: "현장 환경을 고려한 택시 결제 단말기로 신뢰도 높은 결제 경험과 효율적인 서비스 운영을 지원합니다."
  },
  {
    number: "03",
    title: "버스 결제·운영 시스템",
    summary: "승하차 결제, 운전자 단말기, 승객 안내를 하나의 안정적인 흐름으로 연결합니다.",
    tag: "BUS TRANSIT",
    detail: "버스 승하차 단말기와 운전자 단말기, 승객용 안내 장치를 통해 운영자와 승객 모두에게 필요한 정보를 적시에 전달합니다."
  },
  {
    number: "04",
    title: "철도 자동발매·개집표",
    summary: "교통약자 접근성을 고려한 발매부터 개집표까지, 철도 이용의 전 과정을 지원합니다.",
    tag: "RAIL TRANSIT",
    detail: "광역철도 신형 자동발매기, 교통카드 키오스크, 개집표 게이트, 정산기 등을 제공합니다. 승차권 구매·충전·환불과 이용자 통행 처리를 안정적으로 지원합니다."
  }
];

const newsItems = [
  ["2026.03.19", "에이텍모빌리티, 2025년도 사업보고서 공시"],
  ["2025.12.18", "에이텍모빌리티, 미래 모빌리티 기술 역량 강화"],
  ["2025.08.27", "더 편리한 대중교통 환경을 위한 솔루션 고도화"]
];

const productCatalog = {
  bike: [
    ["일레클로 전기자전거 잠금장치", "공유 자전거", "products-bike.png", "0%"],
    ["카카오향 전기자전거 잠금장치", "공유 자전거", "products-bike.png", "50%"],
    ["서울시 공공자전거 잠금장치", "공공 자전거", "products-bike.png", "100%"]
  ],
  taxi: [
    ["T300P 택시 RF-PAD", "택시 결제", "products-taxi.png", "0%"],
    ["T600 택시단말기", "택시 결제", "products-taxi.png", "33.33%"],
    ["T500 택시단말기", "택시 결제", "products-taxi.png", "66.66%"],
    ["T300 차세대 택시단말기", "택시 결제", "products-taxi.png", "100%"]
  ],
  bus: [
    ["버스 승하차단말기 B800", "승하차 결제", "products-bus-1.png", "0%"],
    ["버스 운전자 표출장치 B800", "운행 정보", "products-bus-1.png", "33.33%"],
    ["버스 통합단말기 B800", "운행·결제 통합", "products-bus-1.png", "66.66%"],
    ["B700CI", "통합 단말기", "products-bus-2.png", "66.66%"],
    ["B700CD", "운전자 단말기", "products-bus-2.png", "100%"]
  ],
  rail: [
    ["광역철도 신형 자동발매기", "배리어프리 발매기", "mobility-rail-card.png", "15%"],
    ["교통카드 키오스크", "교통카드 발권·충전", "mobility-rail-card.png", "50%"],
    ["신분당선 게이트", "자동 개집표", "mobility-rail-card.png", "70%"],
    ["슬림게이트", "자동 개집표", "mobility-rail-card.png", "85%"]
  ]
};

const solutionList = document.querySelector("#solution-list");
const dialog = document.querySelector("#solution-dialog");
const dialogContent = document.querySelector("#dialog-content");

solutionList.innerHTML = solutions.map((solution) => `
  <article class="solution-item">
    <span class="solution-number">${solution.number}</span>
    <h3>${solution.title}</h3>
    <p>${solution.summary}</p>
    <span class="solution-tag">${solution.tag}</span>
  </article>
`).join("");

document.querySelector("#news-list").innerHTML = newsItems.map(([date, title]) => `
  <article class="news-item">
    <time datetime="${date.replaceAll(".", "-")}">${date}</time>
    <h3>${title}</h3>
    <a href="#contact" aria-label="${title} 관련 문의">↗</a>
  </article>
`).join("");

document.querySelectorAll("[data-solution]").forEach((button) => {
  button.addEventListener("click", () => {
    const solution = solutions.find((item) => item.number === { bike: "01", taxi: "02", bus: "03", rail: "04" }[button.dataset.solution]);
    const products = productCatalog[button.dataset.solution];
    dialogContent.innerHTML = `
      <p class="eyebrow">${solution.tag}</p>
      <h2>${solution.title}</h2>
      <p class="dialog-description">${solution.detail}</p>
      <div class="product-gallery">
        ${products.map(([name, category, image, position]) => `
          <article class="product-card">
            <div class="product-image" style="--product-image:url('assets/${image}');--product-position:${position}"></div>
            <div><p class="product-category">${category}</p><h3>${name}</h3></div>
          </article>
        `).join("")}
      </div>
    `;
    dialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const subject = encodeURIComponent(`[홈페이지 문의] ${form.company.value}`);
  const body = encodeURIComponent(`회사명: ${form.company.value}\n이메일: ${form.email.value}\n\n문의 내용:\n${form.message.value}`);
  document.querySelector("#form-message").textContent = "메일 작성 창을 엽니다. 전송 후 담당자가 회신드리겠습니다.";
  window.location.href = `mailto:contact@atecmobility.com?subject=${subject}&body=${body}`;
});

document.querySelector(".menu-button").addEventListener("click", (event) => {
  const open = event.currentTarget.getAttribute("aria-expanded") === "true";
  event.currentTarget.setAttribute("aria-expanded", String(!open));
  document.querySelector(".desktop-nav").classList.toggle("is-open", !open);
});
