/**
 * ══════════════════════════════════════════════════
 * AlgoMaster Pro — Application Logic
 * ══════════════════════════════════════════════════
 */

const app = {

  // ─── State ───
  currentQuiz: [],
  currentIndex: 0,
  userAnswers: [],
  timerInterval: null,
  timeRemaining: 0,
  activeModule: '',
  selectedDifficulty: 'all', // 'all', 'facile', 'moyen', 'difficile'
  quizStartTime: null,

  // ─── Module Config ───
  moduleConfig: {
    bases:     { label: 'Les Bases du C', icon: 'fa-cubes',        count: 30, time: 1200 },
    tableaux:  { label: 'Les Tableaux',   icon: 'fa-layer-group',  count: 30, time: 1200 },
    fonctions: { label: 'Les Fonctions',  icon: 'fa-code-branch',  count: 30, time: 1200 },
    chaines:   { label: 'Les Chaînes',    icon: 'fa-quote-right',  count: 30, time: 1200 },
    dates:     { label: 'Dates & Heures', icon: 'fa-calendar-alt', count: 30, time: 1200 },
    final:     { label: 'Examen Final',   icon: 'fa-trophy',       count: 100, time: 3600 }
  },

  // ─── DOM refs ───
  els: {},

  // ══════════════════ INIT ══════════════════
  init() {
    this.els = {
      homeView:       document.getElementById('home-view'),
      quizView:       document.getElementById('quiz-view'),
      resultView:     document.getElementById('result-view'),
      quizModuleLabel:document.getElementById('quiz-module-label'),
      quizCounter:    document.getElementById('quiz-counter'),
      timerDisplay:   document.getElementById('timer-display'),
      quizTimer:      document.getElementById('quiz-timer'),
      quizProgressBar:document.getElementById('quiz-progress-bar'),
      quizNavigator:  document.getElementById('quiz-navigator'),
      questionNumber: document.getElementById('question-number'),
      questionText:   document.getElementById('question-text'),
      optionsGrid:    document.getElementById('options-grid'),
      btnPrev:        document.getElementById('btn-prev'),
      btnNext:        document.getElementById('btn-next'),
      headerStats:    document.getElementById('header-stats'),
      historyContainer: document.getElementById('history-container'),
      diffSelector:   document.getElementById('difficulty-selector'),
      scoreValue:     document.getElementById('score-value'),
      ringFill:       document.getElementById('ring-fill'),
      resultTitle:    document.getElementById('result-title'),
      resultSubtitle: document.getElementById('result-subtitle'),
      statCorrect:    document.getElementById('stat-correct'),
      statWrong:      document.getElementById('stat-wrong'),
      statSkipped:    document.getElementById('stat-skipped'),
      reviewSection:  document.getElementById('review-section'),
      modalOverlay:   document.getElementById('modal-overlay'),
      modalTitle:     document.getElementById('modal-title'),
      modalMessage:   document.getElementById('modal-message'),
      modalCancel:    document.getElementById('modal-cancel'),
      modalConfirm:   document.getElementById('modal-confirm'),
    };

    this.updateHeaderStats();
    this.updateModuleCards();
    this.renderHistory();

    console.log('%c AlgoMaster Pro ✦ Initialized', 'color: #3b82f6; font-weight: bold; font-size: 14px;');
  },

  // ══════════════════ DIFFICULTY ══════════════════
  setDifficulty(diff) {
    this.selectedDifficulty = diff;
    // Update button states
    const btns = this.els.diffSelector.querySelectorAll('.diff-btn');
    btns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.diff === diff);
    });
  },

  filterByDifficulty(questions) {
    if (this.selectedDifficulty === 'all') return questions;
    return questions.filter(q => q.difficulty === this.selectedDifficulty);
  },

  // ══════════════════ VIEW MANAGEMENT ══════════════════
  showView(viewId) {
    ['home-view', 'quiz-view', 'result-view'].forEach(id => {
      document.getElementById(id).classList.remove('active');
    });
    document.getElementById(viewId).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  goHome() {
    clearInterval(this.timerInterval);
    this.updateModuleCards();
    this.updateHeaderStats();
    this.renderHistory();
    this.showView('home-view');
  },

  // ══════════════════ START QUIZ ══════════════════
  startQuiz(module) {
    const config = this.moduleConfig[module];
    if (!config) return;

    this.activeModule = module;
    this.currentIndex = 0;

    let pool = [];
    if (module === 'final') {
      // 20 questions per module for a balanced 100-question exam (5 modules)
      const modules = ['bases', 'tableaux', 'fonctions', 'chaines', 'dates'];
      modules.forEach(m => {
        let mq = questionsDB.filter(q => q.module === m);
        // Examen Final : On ignore le filtre de difficulté pour forcer un vrai mix !
        pool = pool.concat(this.shuffle(mq).slice(0, 20));
      });
      pool = this.shuffle(pool);
      this.timeRemaining = config.time; // 1h
    } else {
      let mq = questionsDB.filter(q => q.module === module);
      mq = this.filterByDifficulty(mq);
      pool = this.shuffle(mq).slice(0, config.count);
      this.timeRemaining = config.time; // 20 min
    }

    if (pool.length === 0) {
      alert('Aucune question disponible pour ce module avec ce niveau de difficulté.');
      return;
    }

    this.currentQuiz = pool;
    this.userAnswers = new Array(pool.length).fill(null);
    this.quizStartTime = Date.now();

    // Update UI labels
    const diffLabel = (this.selectedDifficulty === 'all' || module === 'final') ? '' : ` — ${this.selectedDifficulty.toUpperCase()}`;
    this.els.quizModuleLabel.textContent = config.label + diffLabel;

    this.buildNavigator();
    this.showView('quiz-view');
    this.renderQuestion();
    this.startTimer();
  },

  // ══════════════════ QUESTION RENDERING ══════════════════
  renderQuestion() {
    const q = this.currentQuiz[this.currentIndex];
    const total = this.currentQuiz.length;
    const letters = ['A', 'B', 'C', 'D'];

    // Counter & progress
    this.els.quizCounter.textContent = `${this.currentIndex + 1} / ${total}`;
    this.els.quizProgressBar.style.width = `${((this.currentIndex + 1) / total) * 100}%`;

    // Question number + difficulty badge
    this.els.questionNumber.innerHTML = `Q${this.currentIndex + 1} <span class="diff-badge ${q.difficulty}">${q.difficulty}</span>`;

    // Question text
    this.els.questionText.textContent = q.question;

    // Options
    this.els.optionsGrid.innerHTML = '';
    q.options.forEach((opt, i) => {
      const btn = document.createElement('div');
      btn.className = `option-btn${this.userAnswers[this.currentIndex] === i ? ' selected' : ''}`;
      btn.innerHTML = `
        <div class="option-letter">${letters[i]}</div>
        <div class="option-content">${opt}</div>
      `;
      btn.addEventListener('click', () => this.selectOption(i));
      this.els.optionsGrid.appendChild(btn);
    });

    // Navigation buttons
    this.els.btnPrev.disabled = this.currentIndex === 0;

    if (this.currentIndex === total - 1) {
      this.els.btnNext.innerHTML = '<i class="fas fa-flag-checkered"></i> Terminer';
      this.els.btnNext.className = 'btn btn-glow';
    } else {
      this.els.btnNext.innerHTML = 'Suivant <i class="fas fa-arrow-right"></i>';
      this.els.btnNext.className = 'btn btn-primary';
    }

    this.updateNavigator();
  },

  selectOption(index) {
    this.userAnswers[this.currentIndex] = index;
    this.renderQuestion();
  },

  nextQuestion() {
    if (this.currentIndex < this.currentQuiz.length - 1) {
      this.currentIndex++;
      this.renderQuestion();
    } else {
      this.confirmFinish();
    }
  },

  prevQuestion() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.renderQuestion();
    }
  },

  goToQuestion(index) {
    this.currentIndex = index;
    this.renderQuestion();
  },

  // ══════════════════ NAVIGATOR ══════════════════
  buildNavigator() {
    this.els.quizNavigator.innerHTML = '';
    this.currentQuiz.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.className = 'nav-dot';
      dot.textContent = i + 1;
      dot.addEventListener('click', () => this.goToQuestion(i));
      this.els.quizNavigator.appendChild(dot);
    });
  },

  updateNavigator() {
    const dots = this.els.quizNavigator.querySelectorAll('.nav-dot');
    dots.forEach((dot, i) => {
      dot.classList.remove('active', 'answered');
      if (i === this.currentIndex) {
        dot.classList.add('active');
      } else if (this.userAnswers[i] !== null) {
        dot.classList.add('answered');
      }
    });
  },

  // ══════════════════ TIMER ══════════════════
  startTimer() {
    clearInterval(this.timerInterval);
    this.updateTimerDisplay();

    this.timerInterval = setInterval(() => {
      this.timeRemaining--;
      if (this.timeRemaining <= 0) {
        this.timeRemaining = 0;
        clearInterval(this.timerInterval);
        this.finishQuiz(true);
        return;
      }
      this.updateTimerDisplay();

      // Visual warnings
      const el = this.els.quizTimer;
      el.classList.remove('warning', 'danger');
      if (this.timeRemaining <= 60) el.classList.add('danger');
      else if (this.timeRemaining <= 300) el.classList.add('warning');
    }, 1000);
  },

  updateTimerDisplay() {
    const m = Math.floor(this.timeRemaining / 60);
    const s = this.timeRemaining % 60;
    this.els.timerDisplay.textContent =
      `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  },

  // ══════════════════ FINISH QUIZ ══════════════════
  confirmFinish() {
    const unanswered = this.userAnswers.filter(a => a === null).length;
    let message = 'Voulez-vous terminer le QCM ?';
    if (unanswered > 0) {
      message = `Attention : ${unanswered} question(s) sans réponse. Voulez-vous vraiment terminer ?`;
    }
    this.showModal('Terminer le QCM', message, () => this.finishQuiz(false));
  },

  finishQuiz(timeUp) {
    clearInterval(this.timerInterval);
    this.closeModal();

    let correct = 0, wrong = 0, skipped = 0;
    this.currentQuiz.forEach((q, i) => {
      if (this.userAnswers[i] === null) skipped++;
      else if (this.userAnswers[i] === q.answer) correct++;
      else wrong++;
    });

    const total = this.currentQuiz.length;
    const percent = Math.round((correct / total) * 100);

    this.saveResult(this.activeModule, percent, correct, total);
    this.displayResults(percent, correct, wrong, skipped, total, timeUp);
  },

  // ══════════════════ RESULTS DISPLAY ══════════════════
  displayResults(percent, correct, wrong, skipped, total, timeUp) {
    this.showView('result-view');

    const circumference = 2 * Math.PI * 52;
    const offset = circumference - (percent / 100) * circumference;

    let ringColor = '#ef4444';
    if (percent >= 70) ringColor = '#22c55e';
    else if (percent >= 50) ringColor = '#f59e0b';

    this.els.ringFill.style.stroke = ringColor;
    // Reset then animate
    this.els.ringFill.style.strokeDashoffset = circumference;
    setTimeout(() => {
      this.els.ringFill.style.strokeDashoffset = offset;
    }, 100);

    this.animateNumber(this.els.scoreValue, 0, percent, 1200, '%');

    if (timeUp) {
      this.els.resultTitle.textContent = "⏰ Temps écoulé !";
      this.els.resultTitle.style.color = 'var(--orange)';
    } else if (percent >= 70) {
      this.els.resultTitle.textContent = "🎉 Excellent travail !";
      this.els.resultTitle.style.color = 'var(--green)';
    } else if (percent >= 50) {
      this.els.resultTitle.textContent = "💪 Pas mal, continuez !";
      this.els.resultTitle.style.color = 'var(--orange)';
    } else {
      this.els.resultTitle.textContent = "📚 À revoir...";
      this.els.resultTitle.style.color = 'var(--red)';
    }

    this.els.resultSubtitle.textContent = `${correct} / ${total} bonnes réponses`;
    this.els.statCorrect.textContent = correct;
    this.els.statWrong.textContent = wrong;
    this.els.statSkipped.textContent = skipped;

    this.els.reviewSection.classList.add('hidden');
    this.els.reviewSection.innerHTML = '';
  },

  animateNumber(el, start, end, duration, suffix = '') {
    const startTime = performance.now();
    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (end - start) * eased);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  },

  // ══════════════════ REVIEW ERRORS ══════════════════
  showReview() {
    const section = this.els.reviewSection;
    if (!section.classList.contains('hidden')) {
      section.classList.add('hidden');
      return;
    }

    section.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    this.currentQuiz.forEach((q, i) => {
      const userAns = this.userAnswers[i];
      const isCorrect = userAns === q.answer;

      const div = document.createElement('div');
      div.className = `review-item${isCorrect ? ' correct-review' : ''}`;

      let yourAnswer = userAns !== null ? `${letters[userAns]}. ${q.options[userAns]}` : 'Aucune réponse';

      div.innerHTML = `
        <div class="review-q">
          <strong>Q${i + 1}.</strong> ${q.question}
          <span class="diff-badge ${q.difficulty}">${q.difficulty}</span>
        </div>
        <div class="review-answer your">
          <strong>${isCorrect ? '✅' : '❌'} Votre réponse :</strong> ${yourAnswer}
        </div>
        ${!isCorrect ? `
        <div class="review-answer right">
          <strong>✅ Bonne réponse :</strong> ${letters[q.answer]}. ${q.options[q.answer]}
        </div>` : ''}
        <div class="review-explanation">
          <strong>💡 Explication :</strong> ${q.explanation}
        </div>
      `;
      section.appendChild(div);
    });

    section.classList.remove('hidden');
    section.scrollIntoView({ behavior: 'smooth' });
  },

  // ══════════════════ RETRY ══════════════════
  retryQuiz() {
    this.startQuiz(this.activeModule);
  },

  // ══════════════════ PERSISTENCE ══════════════════
  saveResult(module, percent, correct, total) {
    const best = JSON.parse(localStorage.getItem('algo_best') || '{}');
    if (!best[module] || percent > best[module]) {
      best[module] = percent;
      localStorage.setItem('algo_best', JSON.stringify(best));
    }

    const history = JSON.parse(localStorage.getItem('algo_history') || '[]');
    history.unshift({
      module,
      label: this.moduleConfig[module].label,
      difficulty: this.selectedDifficulty,
      percent,
      correct,
      total,
      date: new Date().toLocaleString('fr-FR')
    });
    if (history.length > 20) history.length = 20;
    localStorage.setItem('algo_history', JSON.stringify(history));
  },

  // ══════════════════ UI UPDATES ══════════════════
  updateHeaderStats() {
    const best = JSON.parse(localStorage.getItem('algo_best') || '{}');
    const modules = ['bases', 'tableaux', 'fonctions', 'chaines', 'dates'];
    const scores = modules.map(m => best[m] || 0);
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    const validated = scores.filter(s => s >= 70).length;

    this.els.headerStats.innerHTML = `
      <div class="stat-pill">
        <span class="lbl">Moyenne</span>
        <span class="val">${avg}%</span>
      </div>
      <div class="stat-pill">
        <span class="lbl">Modules</span>
        <span class="val">${validated}/5</span>
      </div>
    `;
  },

  updateModuleCards() {
    const best = JSON.parse(localStorage.getItem('algo_best') || '{}');
    const modules = ['bases', 'tableaux', 'fonctions', 'chaines', 'dates'];

    modules.forEach(m => {
      const score = best[m] || 0;
      const fill = document.getElementById(`prog-${m}`);
      const label = document.getElementById(`score-${m}`);
      if (fill) {
        fill.style.width = `${score}%`;
        if (score >= 70) fill.style.background = 'linear-gradient(90deg, #22c55e, #4ade80)';
      }
      if (label) {
        label.textContent = score > 0 ? `Meilleur : ${score}%` : '—';
        if (score >= 70) label.style.color = '#22c55e';
        else if (score > 0) label.style.color = 'var(--accent-light)';
      }
    });
  },

  renderHistory() {
    const history = JSON.parse(localStorage.getItem('algo_history') || '[]');
    const container = this.els.historyContainer;

    if (history.length === 0) {
      container.innerHTML = '<p class="empty-history">Aucun résultat pour l\'instant. Lancez un QCM !</p>';
      return;
    }

    let html = '<div class="history-list">';
    history.slice(0, 10).forEach(h => {
      const pass = h.percent >= 70;
      const diffLabel = h.difficulty && h.difficulty !== 'all' ? ` (${h.difficulty})` : '';
      html += `
        <div class="history-item">
          <div class="hi-left">
            <div class="hi-icon ${pass ? 'pass' : 'fail'}">
              <i class="fas ${pass ? 'fa-check' : 'fa-times'}"></i>
            </div>
            <div>
              <div class="hi-module">${h.label}${diffLabel}</div>
              <div class="hi-date">${h.date} — ${h.correct}/${h.total}</div>
            </div>
          </div>
          <div class="hi-score" style="color: ${pass ? 'var(--green)' : 'var(--red)'}">${h.percent}%</div>
        </div>
      `;
    });
    html += '</div>';
    container.innerHTML = html;
  },

  // ══════════════════ MODAL ══════════════════
  showModal(title, message, onConfirm) {
    this.els.modalTitle.textContent = title;
    this.els.modalMessage.textContent = message;
    this.els.modalOverlay.classList.remove('hidden');

    const newCancel = this.els.modalCancel.cloneNode(true);
    const newConfirm = this.els.modalConfirm.cloneNode(true);
    this.els.modalCancel.replaceWith(newCancel);
    this.els.modalConfirm.replaceWith(newConfirm);
    this.els.modalCancel = newCancel;
    this.els.modalConfirm = newConfirm;

    newCancel.addEventListener('click', () => this.closeModal());
    newConfirm.addEventListener('click', () => onConfirm());
  },

  closeModal() {
    this.els.modalOverlay.classList.add('hidden');
  },

  // ══════════════════ HELPERS ══════════════════
  shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
};

// ── Boot ──
window.addEventListener('DOMContentLoaded', () => app.init());
