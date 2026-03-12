(function () {
  const quizForm = document.getElementById('quizForm');
  const questionsContainer = document.getElementById('questionsContainer');
  const sectionTitle = document.getElementById('sectionTitle');
  const sectionDescription = document.getElementById('sectionDescription');
  const progressBar = document.getElementById('progressBar');
  const progressText = document.getElementById('progressText');
  const prevBtn = document.getElementById('prevSection');
  const nextBtn = document.getElementById('nextSection');
  const submitBtn = document.getElementById('submitBtn');
  const resultScreen = document.getElementById('resultScreen');
  const retakeBtn = document.getElementById('retakeBtn');

  let currentSection = 0;
  const totalSections = SECTIONS.length;
  const scores = new Array(SPIRIT_ANIMALS.length).fill(0);

  function renderSection(index) {
    const section = SECTIONS[index];
    sectionTitle.textContent = section.title;
    sectionDescription.textContent = section.description;
    questionsContainer.innerHTML = '';

    section.questions.forEach((question, qIdx) => {
      const fieldset = document.createElement('div');
      fieldset.className = 'question-block';
      fieldset.innerHTML = `
        <p class="question-text">${qIdx + 1}. ${question.q}</p>
        <div class="options" role="radiogroup" aria-label="${question.q}">
          ${question.options.map((opt, oIdx) => `
            <label class="option">
              <input type="radio" name="s${index}_q${qIdx}" value="${opt.animal}" data-animal="${opt.animal}">
              <span class="option-text">${opt.text}</span>
            </label>
          `).join('')}
        </div>
      `;
      questionsContainer.appendChild(fieldset);
    });

    progressBar.style.width = ((index + 1) / totalSections) * 100 + '%';
    progressText.textContent = `Section ${index + 1} of ${totalSections}`;

    prevBtn.disabled = index === 0;
    nextBtn.style.display = index === totalSections - 1 ? 'none' : 'inline-flex';
    submitBtn.style.display = index === totalSections - 1 ? 'inline-flex' : 'none';

    // Restore previously selected answers for this section
    section.questions.forEach((question, qIdx) => {
      const name = `s${index}_q${qIdx}`;
      const saved = sessionStorage.getItem(name);
      if (saved !== null) {
        const radio = questionsContainer.querySelector(`input[name="${name}"][value="${saved}"]`);
        if (radio) radio.checked = true;
      }
    });
  }

  function saveSectionAnswers() {
    const section = SECTIONS[currentSection];
    section.questions.forEach((_, qIdx) => {
      const name = `s${currentSection}_q${qIdx}`;
      const radio = document.querySelector(`input[name="${name}"]:checked`);
      if (radio) sessionStorage.setItem(name, radio.value);
    });
  }

  function computeScoresFromStorage() {
    for (let i = 0; i < scores.length; i++) scores[i] = 0;
    for (let s = 0; s < totalSections; s++) {
      for (let q = 0; q < SECTIONS[s].questions.length; q++) {
        const name = `s${s}_q${q}`;
        const val = sessionStorage.getItem(name);
        if (val !== null) {
          const animalIndex = parseInt(val, 10);
          if (!isNaN(animalIndex) && animalIndex >= 0 && animalIndex < scores.length) {
            scores[animalIndex]++;
          }
        }
      }
    }
  }

  function getResult() {
    let maxScore = 0;
    let resultIndex = 0;
    for (let i = 0; i < scores.length; i++) {
      if (scores[i] > maxScore) {
        maxScore = scores[i];
        resultIndex = i;
      }
    }
    return SPIRIT_ANIMALS[resultIndex];
  }

  function showResult() {
    saveSectionAnswers();
    computeScoresFromStorage();
    const result = getResult();
    document.querySelector('.quiz-main').style.display = 'none';
    document.querySelector('.quiz-header').style.display = 'none';
    resultScreen.classList.add('visible');
    document.getElementById('resultIcon').textContent = result.icon;
    document.getElementById('resultName').textContent = result.name;
    document.getElementById('resultTagline').textContent = result.tagline;
    document.getElementById('resultDescription').textContent = result.description;
    const traitsEl = document.getElementById('resultTraits');
    traitsEl.innerHTML = result.traits.map(t => '<span class="trait">' + t + '</span>').join('');
  }

  prevBtn.addEventListener('click', function () {
    saveSectionAnswers();
    if (currentSection > 0) {
      currentSection--;
      renderSection(currentSection);
    }
  });

  nextBtn.addEventListener('click', function () {
    saveSectionAnswers();
    if (currentSection < totalSections - 1) {
      currentSection++;
      renderSection(currentSection);
    }
  });

  quizForm.addEventListener('submit', function (e) {
    e.preventDefault();
    saveSectionAnswers();
    showResult();
  });

  retakeBtn.addEventListener('click', function () {
    for (let s = 0; s < totalSections; s++) {
      for (let q = 0; q < SECTIONS[s].questions.length; q++) {
        sessionStorage.removeItem(`s${s}_q${q}`);
      }
    }
    currentSection = 0;
    resultScreen.classList.remove('visible');
    document.querySelector('.quiz-main').style.display = 'block';
    document.querySelector('.quiz-header').style.display = 'block';
    renderSection(0);
  });

  // Random hover decoration on buttons (vines, leaves, moss, etc.)
  const HOVER_EFFECTS = ['hover-vines', 'hover-leaves', 'hover-moss', 'hover-branches', 'hover-sparkles'];
  document.body.addEventListener('mouseenter', function (e) {
    const btn = e.target.closest('.btn');
    if (!btn || btn.disabled) return;
    var existing = btn.querySelector('.btn-hover-deco');
    if (existing) existing.remove();
    var deco = document.createElement('div');
    deco.className = 'btn-hover-deco ' + HOVER_EFFECTS[Math.floor(Math.random() * HOVER_EFFECTS.length)];
    btn.insertBefore(deco, btn.firstChild);
  }, true);
  document.body.addEventListener('mouseleave', function (e) {
    var btn = e.target.closest('.btn');
    if (!btn) return;
    if (e.relatedTarget && btn.contains(e.relatedTarget)) return;
    var deco = btn.querySelector('.btn-hover-deco');
    if (deco) deco.remove();
  }, true);

  renderSection(0);
})();
