(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const LEVEL_TR = { easy: "KOLAY", medium: "ORTA", hard: "ZOR" };
  const state = {
    grade: 5,
    examId: "1",
    questions: [],
    answers: {},
    index: 0,
    start: 0,
    elapsed: 0,
    timer: null,
    result: null
  };
  const views = { home: $("#homeView"), exam: $("#examView"), result: $("#resultView") };
  const total = () => state.questions.length || 10;

  function show(name) {
    Object.entries(views).forEach(([k, v]) => v.classList.toggle("hidden", k !== name));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function examInfo() {
    if (state.examId === "mixed") {
      return { title: "Karışık Sınav", topic: "MEB konularından rastgele 10 soru" };
    }
    const exam = MEB_EXAMS.getMeta(state.grade, state.examId);
    return { title: `MEB Deneme ${exam.no}: ${exam.title}`, topic: exam.topic };
  }

  function updateSummary() {
    const info = examInfo();
    $("#summaryTitle").textContent = `${state.grade}. Sınıf · ${info.title}`;
    $("#summaryDesc").textContent = `${info.topic} · 10 soru · 100 puan`;
  }

  function renderExamCards() {
    const list = $("#examList");
    list.innerHTML = "";
    const exams = MEB_EXAMS.list(state.grade);
    $("#examCountLabel").textContent = `${exams.length} hazır sınav + karışık`;

    exams.forEach((exam) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "exam-card" + (state.examId === String(exam.no) ? " selected" : "");
      btn.setAttribute("aria-pressed", String(state.examId === String(exam.no)));
      btn.dataset.exam = String(exam.no);
      const num = document.createElement("span");
      num.className = "exam-no";
      num.textContent = String(exam.no).padStart(2, "0");
      const body = document.createElement("span");
      const title = document.createElement("strong");
      title.textContent = `Deneme ${exam.no} · ${exam.title}`;
      const topic = document.createElement("small");
      topic.textContent = exam.topic;
      const tags = document.createElement("span");
      tags.className = "exam-tags";
      tags.textContent = exam.curriculum;
      body.append(title, topic, tags);
      btn.append(num, body);
      btn.addEventListener("click", () => selectExam(String(exam.no)));
      list.append(btn);
    });

    const mixed = document.createElement("button");
    mixed.type = "button";
    mixed.className = "exam-card mixed" + (state.examId === "mixed" ? " selected" : "");
    mixed.setAttribute("aria-pressed", String(state.examId === "mixed"));
    mixed.dataset.exam = "mixed";
    const icon = document.createElement("span");
    icon.className = "exam-no";
    icon.textContent = "↻";
    const body = document.createElement("span");
    body.innerHTML = "<strong>Karışık Sınav</strong><small>Her sınıf başlangıcında soru havuzundan rastgele 10 yeni soru.</small>";
    mixed.append(icon, body);
    mixed.addEventListener("click", () => selectExam("mixed"));
    list.append(mixed);
    updateSummary();
  }

  function selectExam(id) {
    state.examId = id;
    $$("#examList .exam-card").forEach((b) => {
      const on = b.dataset.exam === id;
      b.classList.toggle("selected", on);
      b.setAttribute("aria-pressed", String(on));
    });
    updateSummary();
  }

  $$("#gradeList .chip").forEach((b) =>
    b.addEventListener("click", () => {
      $$("#gradeList .chip").forEach((x) => {
        x.classList.remove("selected");
        x.setAttribute("aria-pressed", "false");
      });
      b.classList.add("selected");
      b.setAttribute("aria-pressed", "true");
      state.grade = Number(b.dataset.grade);
      renderExamCards();
    })
  );

  $("#startBtn").addEventListener("click", startExam);

  function startExam() {
    const info = examInfo();
    state.questions =
      state.examId === "mixed"
        ? EXAM_BANK.getExam(state.grade, "medium")
        : MEB_EXAMS.getExam(state.grade, state.examId);
    state.answers = {};
    state.index = 0;
    state.start = Date.now();
    state.elapsed = 0;
    $("#examTitle").textContent = info.title;
    $("#examTopic").textContent = info.topic;
    $("#examMeta").textContent = `${state.grade}. Sınıf · ${info.title}`;
    $("#resultMeta").textContent = `${state.grade}. Sınıf · ${info.title}`;
    show("exam");
    renderQuestion();
    renderDots();
    updateProgress();
    clearInterval(state.timer);
    state.timer = setInterval(updateTimer, 1000);
    updateTimer();
  }

  function updateTimer() {
    state.elapsed = Math.floor((Date.now() - state.start) / 1000);
    const m = String(Math.floor(state.elapsed / 60)).padStart(2, "0");
    const s = String(state.elapsed % 60).padStart(2, "0");
    $("#timer").textContent = `${m}:${s}`;
  }

  function renderQuestion() {
    const q = state.questions[state.index];
    const n = total();
    $("#questionNumber").textContent = `SORU ${String(state.index + 1).padStart(2, "0")} / ${n}`;
    const badge = $("#difficultyBadge");
    badge.textContent = LEVEL_TR[q.level];
    badge.className = `badge badge-${q.level}`;
    $("#questionText").textContent = q.text;
    const passage = $("#passageBox");
    passage.textContent = q.passage || "";
    passage.classList.toggle("hidden", !q.passage);

    const list = $("#optionsList");
    list.innerHTML = "";
    q.options.forEach((opt, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "option" + (state.answers[state.index] === opt ? " selected" : "");
      const key = document.createElement("span");
      key.className = "option-key";
      key.textContent = "ABCD"[i];
      const txt = document.createElement("span");
      txt.textContent = opt;
      b.append(key, txt);
      b.addEventListener("click", () => {
        state.answers[state.index] = opt;
        renderQuestion();
        renderDots();
        updateProgress();
      });
      list.append(b);
    });

    const first = state.index === 0;
    $("#prevBtn").disabled = first;
    $("#nextBtn").textContent =
      state.index === n - 1 ? "Sınavı bitir →" : "Sonraki soru →";
    $("#answeredHint").textContent = state.answers[state.index]
      ? "Cevabın kaydedildi"
      : "Bir seçenek işaretle";
  }

  function renderDots() {
    const wrap = $("#questionDots");
    wrap.innerHTML = "";
    state.questions.forEach((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className =
        "q-dot" + (i === state.index ? " current" : "") + (state.answers[i] ? " done" : "");
      b.textContent = i + 1;
      b.setAttribute("aria-label", `${i + 1}. soru`);
      b.addEventListener("click", () => {
        state.index = i;
        renderQuestion();
        renderDots();
      });
      wrap.append(b);
    });
  }

  function updateProgress() {
    const n = total();
    const answered = Object.keys(state.answers).length;
    const pct = Math.round((answered / n) * 100);
    $("#progressText").textContent = `${answered} / ${n} cevaplandı`;
    $("#progressPercent").textContent = `${pct}%`;
    $("#progressBar").style.width = `${pct}%`;
  }

  $("#prevBtn").addEventListener("click", () => {
    if (state.index > 0) {
      state.index--;
      renderQuestion();
      renderDots();
    }
  });
  $("#nextBtn").addEventListener("click", () => {
    if (state.index < total() - 1) {
      state.index++;
      renderQuestion();
      renderDots();
    } else {
      finishPrompt();
    }
  });
  $("#finishBtn").addEventListener("click", finishPrompt);

  let modalTrigger = null;
  function finishPrompt() {
    modalTrigger = document.activeElement;
    const blank = total() - Object.keys(state.answers).length;
    $("#modalText").textContent = blank
      ? `${blank} soruyu boş bıraktın. Boş sorular yanlış sayılmaz; her doğru cevap 10 puan kazandırır ve sınav 100 puan üzerinden değerlendirilir.`
      : "Tüm soruları cevapladın. Sonuçlarını görmek için sınavı bitirebilirsin.";
    $("#confirmModal").classList.remove("hidden");
    $("#confirmFinish").focus();
  }
  function closeModal() {
    $("#confirmModal").classList.add("hidden");
    if (modalTrigger) modalTrigger.focus();
    modalTrigger = null;
  }
  $("#continueBtn").addEventListener("click", closeModal);
  $("#confirmFinish").addEventListener("click", () => {
    closeModal();
    finishExam();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("#confirmModal").classList.contains("hidden")) closeModal();
  });

  function finishExam() {
    clearInterval(state.timer);
    updateTimer();
    let correct = 0;
    state.questions.forEach((q, i) => {
      if (state.answers[i] === q.correct) correct++;
    });
    const answered = Object.keys(state.answers).length;
    const score = Math.round((correct / total()) * 100);
    state.result = { correct, wrong: answered - correct, blank: total() - answered, score };
    renderResult();
    show("result");
  }

  function renderResult() {
    const r = state.result;
    const percent = r.score;
    $("#scoreValue").textContent = percent;
    $("#scoreRing").style.background = `conic-gradient(#63dcc4 ${percent * 3.6}deg, rgba(255,255,255,0.16) 0deg)`;
    $("#resultHeadline").textContent =
      percent >= 90 ? "Mükemmel performans!" :
      percent >= 70 ? "Çok iyi ilerliyorsun!" :
      percent >= 50 ? "Güzel bir gelişim alanı!" :
      "Tekrar ederek daha iyi sonuç alabilirsin.";
    $("#resultMessage").textContent =
      "Doğru cevapları ve açıklamaları aşağıda inceleyerek eksik olduğun konuları tekrar et.";
    $("#correctChip").textContent = `✓ ${r.correct} Doğru`;
    $("#wrongChip").textContent = `× ${r.wrong} Yanlış`;
    $("#timeChip").textContent = `◷ ${$("#timer").textContent}`;
    $("#percentStat").textContent = `%${percent}`;
    $("#correctStat").textContent = r.correct;
    $("#wrongStat").textContent = r.wrong;
    $("#blankStat").textContent = r.blank;

    const review = $("#reviewList");
    review.innerHTML = "";
    state.questions.forEach((q, i) => {
      const user = state.answers[i];
      const ok = user === q.correct;
      const item = document.createElement("article");
      item.className = "review-item card";
      const head = document.createElement("div");
      head.className = "review-item-head";
      const num = document.createElement("span");
      num.textContent = `SORU ${String(i + 1).padStart(2, "0")} · ${LEVEL_TR[q.level]}`;
      const status = document.createElement("b");
      status.className = `review-status ${ok ? "good" : "bad"}`;
      status.textContent = ok ? "✓ DOĞRU" : user ? "× YANLIŞ" : "– BOŞ";
      head.append(num, status);
      item.append(head);
      if (q.passage) {
        const p = document.createElement("div");
        p.className = "passage";
        p.textContent = q.passage;
        item.append(p);
      }
      const question = document.createElement("p");
      question.className = "review-question";
      question.textContent = q.text;
      item.append(question);
      ["Senin cevabın", "Doğru cevap"].forEach((label, idx) => {
        const p = document.createElement("p");
        p.className = "review-answer";
        const b = document.createElement("b");
        b.textContent = `${label}: `;
        p.append(b, document.createTextNode((idx === 0 ? user : q.correct) || "Boş bırakıldı"));
        item.append(p);
      });
      const ex = document.createElement("div");
      ex.className = "review-explanation";
      ex.textContent = `Açıklama: ${q.explanation}`;
      item.append(ex);
      review.append(item);
    });
  }

  $("#exitExam").addEventListener("click", () => {
    if (confirm("Sınavdan çıkarsan mevcut cevapların silinecek. Devam edilsin mi?")) {
      clearInterval(state.timer);
      show("home");
    }
  });
  $("#homeFromResult").addEventListener("click", () => show("home"));
  $("#retryBtn").addEventListener("click", startExam);

  renderExamCards();
})();
