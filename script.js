const distances = document.querySelectorAll('[data-distance]');
const rideChoices = document.querySelectorAll('.ride-choice');
const batteryResult = document.querySelector('#battery-result');
const rangeResult = document.querySelector('#range-result');
const rangeNote = document.querySelector('#range-note');
const rangeFill = document.querySelector('#range-fill');
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('#primary-nav');

let distance = 15;

const ranges = {
  local: { small: [50, 100], large: [85, 150], label: '10–25 mph' },
  commute: { small: [30, 50], large: [55, 90], label: '25–45 mph' },
  fast: { small: [25, 50], large: [40, 80], label: '45+ mph' }
};

function updateRecommendation() {
  const ride = document.querySelector('input[name="ride"]:checked').value;
  const data = ranges[ride];
  const useLarge = distance > data.small[0] * 0.65;
  const selected = useLarge ? data.large : data.small;

  batteryResult.textContent = `${useLarge ? '70' : '40'} Ah battery`;
  rangeResult.textContent = `Spark lists ${selected[0]}–${selected[1]} miles at ${data.label}.`;
  rangeNote.textContent = `Your selected ${distance}-mile day sits within the published range band. Confirm real-world needs with Spark.`;
  rangeFill.style.width = `${Math.min(100, Math.max(18, (distance / selected[0]) * 100))}%`;
}

distances.forEach((button) => {
  button.addEventListener('click', () => {
    distances.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    distance = Number(button.dataset.distance);
    updateRecommendation();
  });
});

rideChoices.forEach((choice) => {
  choice.addEventListener('change', () => {
    rideChoices.forEach((item) => item.classList.remove('active'));
    choice.classList.add('active');
    updateRecommendation();
  });
});

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
  });
});
