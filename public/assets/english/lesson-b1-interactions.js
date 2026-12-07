// Interactive activities for the English B1 lesson plan.
// Everything runs in the browser; nothing a learner types or selects is sent anywhere.
(() => {
  const root = document.querySelector('.lesson-english');
  if (!root) return;

  const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) =>
    String(s ?? '').toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, ' ').trim();
  const wordCount = (s) => (String(s).trim().match(/\S+/g) || []).length;
  const parse = (json, fallback) => {
    try { return JSON.parse(json); } catch { return fallback; }
  };

  /* 1. Clickable questions (warm-up) ------------------------------------ */
  root.querySelectorAll('.pick-q').forEach((q) => {
    const multi = q.dataset.multi === 'true';
    const buttons = [...q.querySelectorAll('button.pick')];
    const out = q.querySelector('.pq-response');
    const reason = q.querySelector('.pq-reason');

    const render = () => {
      const chosen = buttons.filter((b) => b.getAttribute('aria-pressed') === 'true');
      out.hidden = chosen.length === 0;
      if (reason) reason.hidden = chosen.length === 0;
      out.innerHTML =
        chosen
          .map(
            (b) =>
              `<div class="pq-item"><strong>${esc(b.dataset.label || b.textContent.trim())}</strong>` +
              `<p>${esc(b.dataset.response)}</p>` +
              (b.dataset.stem ? `<p class="stem">Try saying: <em>${esc(b.dataset.stem)}</em></p>` : '') +
              `</div>`
          )
          .join('') + (q.dataset.closing ? `<p class="pq-note">${esc(q.dataset.closing)}</p>` : '');
    };

    buttons.forEach((b) =>
      b.addEventListener('click', () => {
        if (multi) {
          b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
        } else {
          buttons.forEach((o) => o.setAttribute('aria-pressed', 'false'));
          b.setAttribute('aria-pressed', 'true');
        }
        render();
      })
    );

    q.querySelector('.pq-check')?.addEventListener('click', () => {
      const text = q.querySelector('textarea').value.trim();
      const fb = q.querySelector('.pq-reason-feedback');
      let msg;
      if (wordCount(text) < 5) {
        msg = 'Write a full sentence first. You can start with the “Try saying” sentence above.';
      } else if (!/\b(because|since|so that|in order to|to help|to keep|to bring)\b/i.test(text)) {
        msg = 'Good start. Now add a reason, for example with “because”, to explain your idea.';
      } else {
        msg = 'Well done: you gave an idea and a reason. Now say it aloud, then ask a partner if they agree.';
      }
      fb.textContent = msg;
    });
  });

  /* 2. Multiple choice with feedback for the option the learner chose ---- */
  root.querySelectorAll('form.mc-set').forEach((form) => {
    const fields = [...form.querySelectorAll('fieldset.mc-q')];
    const score = form.querySelector('.quiz-score');

    const update = () => {
      const answered = fields.filter((f) => f.dataset.result);
      const right = fields.filter((f) => f.dataset.result === 'correct').length;
      if (!answered.length) { score.textContent = ''; return; }
      let text = `${right} of ${fields.length} correct`;
      if (answered.length < fields.length) text += ` so far (${answered.length} answered)`;
      text += '.';
      if (right === fields.length) text += ' Excellent work!';
      score.textContent = text;
    };

    form.addEventListener('change', (event) => {
      const input = event.target.closest('input[type="radio"]');
      if (!input) return;
      const field = input.closest('fieldset');
      const correct = input.value === field.dataset.correct;
      field.dataset.result = correct ? 'correct' : 'incorrect';
      field.querySelector('.feedback').innerHTML =
        `<strong>${correct ? 'Correct.' : 'Not quite.'}</strong> ${esc(input.dataset.why)}`;
      update();
    });

    form.addEventListener('reset', () => {
      fields.forEach((f) => {
        delete f.dataset.result;
        f.querySelector('.feedback').textContent = '';
      });
      score.textContent = '';
    });
  });

  /* 3. Typed gaps -------------------------------------------------------- */
  root.querySelectorAll('form.gap-set').forEach((form) => {
    const gaps = [...form.querySelectorAll('input.gap')];
    const list = form.querySelector('.gap-feedback');
    const score = form.querySelector('.quiz-score');

    const run = (reveal) => {
      let right = 0;
      const items = gaps.map((g, i) => {
        const val = norm(g.value);
        const answers = g.dataset.answer.split('|').map(norm);
        const ok = answers.includes(val);
        const n = i + 1;
        g.setAttribute('aria-invalid', String(!ok && val !== ''));
        if (ok) {
          right++;
          return `<li data-state="correct">✓ <strong>${n}.</strong> ${esc(g.value.trim())} — ${esc(g.dataset.why)}</li>`;
        }
        if (!val) {
          return `<li data-state="empty"><strong>${n}.</strong> Write the verb in the correct form. ${reveal ? 'Answer: <strong>' + esc(g.dataset.answer.split('|')[0]) + '</strong>. ' + esc(g.dataset.why) : ''}</li>`;
        }
        const tip = parse(g.dataset.tips, []).find((t) => new RegExp(t.re, 'i').test(val));
        return (
          `<li data-state="incorrect">✗ <strong>${n}.</strong> ${esc(tip ? tip.msg : 'Not quite.')} ` +
          (reveal
            ? `Answer: <strong>${esc(g.dataset.answer.split('|')[0])}</strong>. ${esc(g.dataset.why)}`
            : `Hint: ${esc(g.dataset.hint)}`) +
          `</li>`
        );
      });
      list.innerHTML = items.join('');
      score.textContent = `${right} of ${gaps.length} correct.` + (right === gaps.length ? ' Excellent work!' : '');
    };

    form.addEventListener('submit', (event) => { event.preventDefault(); run(false); });
    form.querySelector('.gap-reveal')?.addEventListener('click', () => run(true));
    form.addEventListener('reset', () => {
      gaps.forEach((g) => g.removeAttribute('aria-invalid'));
      list.innerHTML = '';
      score.textContent = '';
    });
  });

  /* 4. Open comprehension answers: key-idea feedback --------------------- */
  root.querySelectorAll('.open-q').forEach((q) => {
    const ideas = parse(q.dataset.ideas, []);
    const box = q.querySelector('textarea');
    const out = q.querySelector('.oq-feedback');
    const model = q.querySelector('.oq-model-text');

    q.querySelector('.oq-check').addEventListener('click', () => {
      const text = box.value.trim();
      if (wordCount(text) < 3) {
        out.innerHTML = '<p>Write your answer first, in a full sentence, then check it.</p>';
        return;
      }
      const results = ideas.map((idea) => {
        const terms = idea.any || [];
        const hits = terms.filter((t) => new RegExp('\\b' + t, 'i').test(text)).length;
        return { idea, ok: hits >= (idea.min || 1) };
      });
      const found = results.filter((r) => r.ok).length;
      const lines = results.map((r) =>
        r.ok
          ? `<li data-state="correct">✓ ${esc(r.idea.found)}</li>`
          : `<li data-state="missing">○ ${esc(r.idea.hint)}</li>`
      );
      const length = wordCount(text) < 6 ? '<p class="oq-length">Try to write a longer, complete sentence.</p>' : '';
      out.innerHTML =
        `<p><strong>You covered ${found} of ${ideas.length} key ideas.</strong></p><ul>${lines.join('')}</ul>${length}` +
        `<p class="small">This checker looks for key ideas, so a good answer in different words may score lower. Compare with the model answer.</p>`;
    });

    q.querySelector('.oq-show').addEventListener('click', (event) => {
      model.hidden = !model.hidden;
      event.currentTarget.textContent = model.hidden ? 'Show model answer' : 'Hide model answer';
    });
  });

  /* 5. Highlight vocabulary in the reading text ------------------------- */
  const toggle = document.getElementById('vocab-toggle');
  const reading = document.getElementById('reading-text');
  toggle?.addEventListener('change', () => reading?.classList.toggle('show-vocab', toggle.checked));
})();
