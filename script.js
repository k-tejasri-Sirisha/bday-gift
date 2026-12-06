const enterButton = document.getElementById('enterButton');
const opening = document.getElementById('opening');
const openingContent = document.querySelector('.opening-content');
const mainContent = document.getElementById('mainContent');
const phases = ['welcome','surprise','memories','story','reasons','birthday','letter','final'];
let openingTimer;

function startOpeningDelay() {
  clearTimeout(openingTimer);
  openingContent.classList.remove('message-visible');
  enterButton.disabled = true;

  // Keep the screen completely black for four seconds.
  openingTimer = setTimeout(() => {
    openingContent.classList.add('message-visible');
    enterButton.disabled = false;
  }, 4000);
}

function showPhase(id) {
  phases.forEach(phaseId => {
    const section = document.getElementById(phaseId);
    if (section) section.classList.toggle('active', phaseId === id);
  });
  window.scrollTo({top:0, behavior:'instant'});
}

function returnToBeginning() {
  mainContent.classList.add('hidden');
  phases.forEach(phaseId => {
    const section = document.getElementById(phaseId);
    if (section) section.classList.remove('active');
  });

  opening.style.display = 'grid';
  opening.style.transition = 'none';
  opening.style.opacity = '1';
  openingContent.classList.remove('message-visible');
  window.scrollTo({top:0, behavior:'instant'});

  // Replay the original four-second black-screen intro.
  startOpeningDelay();
}

startOpeningDelay();

enterButton.addEventListener('click', () => {
  if (enterButton.disabled) return;

  clearTimeout(openingTimer);
  opening.style.transition = 'opacity .8s ease';
  opening.style.opacity = '0';

  setTimeout(() => {
    opening.style.display = 'none';
    opening.style.opacity = '1';
    mainContent.classList.remove('hidden');
    showPhase('welcome');
  }, 800);
});

document.querySelectorAll('.continue-button').forEach(button => {
  button.addEventListener('click', () => {
    if (!button.disabled) showPhase(button.dataset.next);
  });
});

document.getElementById('surpriseButton').addEventListener('click', () => {
  const card = document.getElementById('surpriseCard');
  card.classList.toggle('hidden');
  const opened = !card.classList.contains('hidden');
  document.getElementById('surpriseButton').textContent =
    opened ? '💗 Hide the surprise' : '✨ Open your surprise ✨';
  document.getElementById('nextAfterSurprise').disabled = !opened;
});

let revealedReasons = 0;
const reasonCards = document.querySelectorAll('.reason-card');

reasonCards.forEach(card => {
  card.addEventListener('click', () => {
    if (!card.classList.contains('revealed')) {
      card.classList.add('revealed');
      revealedReasons++;
      if (revealedReasons === reasonCards.length) {
        document.getElementById('nextAfterReasons').disabled = false;
      }
    }
  });
});

document.getElementById('blowButton').addEventListener('click', () => {
  document.querySelector('.cake').classList.add('blown');
  document.getElementById('wishMessage').textContent =
    'Your wish is on its way to the universe! ✨💗';
  document.getElementById('blowButton').textContent = 'Wish made! 💕';
  document.getElementById('blowButton').disabled = true;
  document.getElementById('nextAfterBirthday').disabled = false;

  const holder = document.getElementById('confetti');
  holder.innerHTML = '';
  for (let i = 0; i < 75; i++) {
    const bit = document.createElement('span');
    bit.style.left = Math.random() * 100 + '%';
    bit.style.animationDelay = Math.random() * 1.2 + 's';
    bit.style.background = ['#ff78bd','#ffe27b','#c9a4ff','#ffffff'][i % 4];
    holder.appendChild(bit);
  }
});

document.getElementById('letterButton').addEventListener('click', () => {
  const paper = document.getElementById('letterPaper');
  paper.classList.toggle('hidden');
  const opened = !paper.classList.contains('hidden');
  document.getElementById('letterButton').textContent =
    opened ? 'Close your letter 💗' : 'Open your letter 💌';
  document.getElementById('nextAfterLetter').disabled = !opened;
});

document.getElementById('backToBeginning').addEventListener('click', returnToBeginning);
