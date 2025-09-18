let energy = 0;
let clickPower = 1;
let generatorCount = 0;
let generatorCost = 10;
let generatorPower = 1;
let clickUpgradeLevel = 0;
let clickUpgradeCost = 50;
let genUpgradeLevel = 0;
let genUpgradeCost = 200;
let regionUnlocked = false;

const DOM = {
  energy: document.getElementById("energy"),
  clickBtn: document.getElementById("clickButton"),
  generatorCount: document.getElementById("generatorCount"),
  generatorCost: document.getElementById("generatorCost"),
  generatorPower: document.getElementById("generatorPower"),
  buyGenerator: document.getElementById("buyGenerator"),
  clickUpgradeCost: document.getElementById("clickUpgradeCost"),
  clickUpgradeLevel: document.getElementById("clickUpgradeLevel"),
  buyClickUpgrade: document.getElementById("buyClickUpgrade"),
  genUpgradeCost: document.getElementById("genUpgradeCost"),
  genUpgradeLevel: document.getElementById("genUpgradeLevel"),
  buyGenUpgrade: document.getElementById("buyGenUpgrade"),
  regionBtn: document.getElementById("unlockRegionBtn"),
  regionStatus: document.getElementById("regionStatus"),
  resetBtn: document.getElementById("resetGame"),
};

// 클릭
DOM.clickBtn.addEventListener("click", () => {
  energy += clickPower;
  updateUI();
  saveGame();
});

// 생산기 구매
DOM.buyGenerator.addEventListener("click", () => {
  if (energy >= generatorCost) {
    energy -= generatorCost;
    generatorCount++;
    generatorCost = Math.floor(generatorCost * 1.3);
    updateUI();
    saveGame();
  }
});

// 클릭 업그레이드
DOM.buyClickUpgrade.addEventListener("click", () => {
  if (energy >= clickUpgradeCost) {
    energy -= clickUpgradeCost;
    clickUpgradeLevel++;
    clickPower += 1;
    clickUpgradeCost = Math.floor(clickUpgradeCost * 2);
    updateUI();
    saveGame();
  }
});

// 생산기 업그레이드
DOM.buyGenUpgrade.addEventListener("click", () => {
  if (energy >= genUpgradeCost) {
    energy -= genUpgradeCost;
    genUpgradeLevel++;
    generatorPower *= 2;
    genUpgradeCost = Math.floor(genUpgradeCost * 2.5);
    updateUI();
    saveGame();
  }
});

// 지역 해금
DOM.regionBtn.addEventListener("click", () => {
  if (!regionUnlocked && energy >= 1000) {
    energy -= 1000;
    regionUnlocked = true;
    DOM.regionStatus.textContent = "🌍 신지역 해금됨: 태양광 플랜트!";
    DOM.regionBtn.disabled = true;
    updateUI();
    saveGame();
  }
});

// 자동 생산기
setInterval(() => {
  energy += generatorCount * generatorPower;
  updateUI();
  saveGame();
}, 1000);

// UI 업데이트
function updateUI() {
  DOM.energy.textContent = format(energy);
  DOM.generatorCount.textContent = generatorCount;
  DOM.generatorCost.textContent = format(generatorCost);
  DOM.generatorPower.textContent = generatorPower;
  DOM.clickUpgradeLevel.textContent = clickUpgradeLevel;
  DOM.clickUpgradeCost.textContent = format(clickUpgradeCost);
  DOM.genUpgradeLevel.textContent = genUpgradeLevel;
  DOM.genUpgradeCost.textContent = format(genUpgradeCost);
  if (regionUnlocked) {
    DOM.regionStatus.textContent = "🌍 신지역 해금됨: 태양광 플랜트!";
    DOM.regionBtn.disabled = true;
  }
}

// 숫자 포맷
function format(num) {
  if (num >= 1e9) return (num / 1e9).toFixed(2) + "B";
  if (num >= 1e6) return (num / 1e6).toFixed(2) + "M";
  if (num >= 1e3) return (num / 1e3).toFixed(2) + "K";
  return Math.floor(num);
}

// 저장
function saveGame() {
  const data = {
    energy,
    clickPower,
    generatorCount,
    generatorCost,
    generatorPower,
    clickUpgradeLevel,
    clickUpgradeCost,
    genUpgradeLevel,
    genUpgradeCost,
    regionUnlocked,
  };
  localStorage.setItem("energyGameSave", JSON.stringify(data));
}

// 불러오기 (초기 렌더 포함)
function loadGame() {
  try {
    const data = JSON.parse(localStorage.getItem("energyGameSave"));
    if (data) {
      energy = data.energy ?? 0;
      clickPower = data.clickPower ?? 1;
      generatorCount = data.generatorCount ?? 0;
      generatorCost = data.generatorCost ?? 10;
      generatorPower = data.generatorPower ?? 1;
      clickUpgradeLevel = data.clickUpgradeLevel ?? 0;
      clickUpgradeCost = data.clickUpgradeCost ?? 50;
      genUpgradeLevel = data.genUpgradeLevel ?? 0;
      genUpgradeCost = data.genUpgradeCost ?? 200;
      regionUnlocked = !!data.regionUnlocked;
    }
  } catch (e) {
    console.warn("Save data load failed:", e);
  }
  updateUI();
}

window.addEventListener("load", loadGame);

// 초기화
DOM.resetBtn.addEventListener("click", () => {
  localStorage.removeItem("energyGameSave");
  energy = 0;
  clickPower = 1;
  generatorCount = 0;
  generatorCost = 10;
  generatorPower = 1;
  clickUpgradeLevel = 0;
  clickUpgradeCost = 50;
  genUpgradeLevel = 0;
  genUpgradeCost = 200;
  regionUnlocked = false;
  DOM.regionBtn.disabled = false;
  DOM.regionStatus.textContent = "🔒 아직 해금되지 않음";
  updateUI();
});
