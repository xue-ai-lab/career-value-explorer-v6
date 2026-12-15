/* ============================================================
   《项目管理的段位测评报告》 V6.0 — 引擎（运行逻辑）
   只读 V5.* 配置，不做内容；报告 = 用户信息 × 答题证据 × 岗位/行业知识库
   ============================================================ */
(function () {
    'use strict';
    const V = window.V5;
    const LS_PROGRESS = 'careerValueV6.progress';
    const LS_RESULT = 'careerValueV6.result';

    const state = { page: 'home', info: null, index: 0, answers: {}, questions: [], result: null, source: '' };

    /* ---------- 存储 ---------- */
    function saveProgress() { try { localStorage.setItem(LS_PROGRESS, JSON.stringify({ info: state.info, index: state.index, answers: state.answers, questions: state.questions })); } catch (e) {} }
    function clearProgress() { try { localStorage.removeItem(LS_PROGRESS); } catch (e) {} }
    function clearResult() { try { localStorage.removeItem(LS_RESULT); } catch (e) {} }
    function saveResult(r) { try { localStorage.setItem(LS_RESULT, JSON.stringify(r)); } catch (e) {} }
    function clearAll() { clearProgress(); clearResult(); }
    function loadProgress() { try { const r = localStorage.getItem(LS_PROGRESS); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
    function loadResult() { try { const r = localStorage.getItem(LS_RESULT); return r ? JSON.parse(r) : null; } catch (e) { return null; } }

    /* ---------- 工具 ---------- */
    function el(id) { return document.getElementById(id); }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
    function showPage(name) { document.querySelectorAll('.page').forEach(p => p.classList.remove('active')); const e = el('page-' + name); if (e) e.classList.add('active'); state.page = name; window.scrollTo({ top: 0 }); }
    let toastTimer = null;
    function toast(msg) { const t = el('toast'); if (!t) return; t.textContent = msg; t.classList.remove('hidden'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add('hidden'), 2400); }
    function detectSource() { try { const p = new URLSearchParams(location.search); return p.get('source') || p.get('s') || ''; } catch (e) { return ''; } }

    /* ---------- 用户信息展示名（含"其他"自由填写） ---------- */
    function jobLabel(info) { return (info.job === V.JOB_OTHER_INDEX) ? ('其他' + (info.jobOther ? '：' + info.jobOther : '')) : V.JOB_OPTIONS[info.job]; }
    function industryLabel(info) { return (info.industry === V.INDUSTRY_OTHER_INDEX) ? ('其他' + (info.industryOther ? '：' + info.industryOther : '')) : V.INDUSTRY_OPTIONS[info.industry]; }
    function yearsLabel(info) { return V.YEARS_OPTIONS[info.years]; }
    function metaLabel(info) { return industryLabel(info) + '｜' + jobLabel(info) + '｜' + yearsLabel(info); }
    function jobKey(info) { const j = (info && info.job != null) ? info.job : 8; return V.JOB_KEY_MAP[j] || 'other'; }
    function jobOf(info) { return V.JOBS[jobKey(info)]; }
    function industryOf(info) { return V.INDUSTRIES[(info && info.industry != null) ? info.industry : 9] || V.INDUSTRIES[9]; }

    /* ---------- 首页 ---------- */
    function initHome() {
        const prog = loadProgress();
        const resumeBtn = el('btn-resume');
        if (prog && prog.answers && Object.keys(prog.answers).length > 0) resumeBtn.classList.remove('hidden');
        else resumeBtn.classList.add('hidden');
        el('btn-start').onclick = () => { clearAll(); state.info = { job: null, industry: null, years: null, jobOther: '', industryOther: '' }; state.index = 0; state.answers = {}; state.questions = []; state.result = null; showPage('info'); renderInfo(); };
        resumeBtn.onclick = () => {
            if (prog) {
                state.info = prog.info || {}; state.index = Math.min(prog.index || 0, (prog.questions && prog.questions.length ? prog.questions.length : 10) - 1); state.answers = prog.answers || {}; state.questions = prog.questions || buildQuestionSet(state.info); state.result = null;
                showPage('quiz'); renderQuestion();
            }
        };
    }

    /* ---------- 信息收集（3 项） ---------- */
    function renderInfo() {
        const wrap = el('info-fields');
        wrap.innerHTML = '';
        V.INFO_FIELDS.forEach(f => {
            const field = document.createElement('div');
            field.className = 'info-field';
            const label = document.createElement('div');
            label.className = 'info-field-label';
            label.textContent = f.label + (f.required ? '' : '（可跳过）');
            field.appendChild(label);
            const optWrap = document.createElement('div');
            optWrap.className = f.type === 'radio' ? 'info-cards' : 'info-options';
            const buttons = [];
            let otherEl = null, otherInput = null;
            f.options.forEach((opt, i) => {
                const chip = document.createElement('button');
                chip.type = 'button';
                chip.className = f.type === 'radio' ? 'info-card' : 'info-chip';
                chip.textContent = opt;
                buttons.push(chip);
                chip.addEventListener('click', () => {
                    state.info[f.key] = i;
                    buttons.forEach((c, k) => c.classList.toggle('selected', k === i));
                    if (f.hasOther) {
                        const isOther = i === (f.key === 'job' ? V.JOB_OTHER_INDEX : V.INDUSTRY_OTHER_INDEX);
                        if (isOther) {
                            if (otherEl) otherEl.classList.remove('hidden');
                            if (otherInput) otherInput.value = state.info[f.key + 'Other'] || '';
                        } else {
                            // 切换离开「其他」时清空之前填写的自定义内容
                            if (otherEl) otherEl.classList.add('hidden');
                            state.info[f.key + 'Other'] = '';
                            if (otherInput) otherInput.value = '';
                        }
                    }
                    updateInfoHint();
                });
                optWrap.appendChild(chip);
            });
            field.appendChild(optWrap);
            if (f.hasOther) {
                otherEl = document.createElement('div');
                otherEl.className = 'info-other hidden';
                otherInput = document.createElement('input');
                otherInput.type = 'text';
                otherInput.className = 'info-other-input';
                otherInput.maxLength = 24;
                otherInput.placeholder = '请输入你的' + (f.key === 'job' ? '岗位' : '行业');
                otherInput.addEventListener('input', () => { state.info[f.key + 'Other'] = otherInput.value.trim(); updateInfoHint(); });
                otherEl.appendChild(otherInput);
                field.appendChild(otherEl);
            }
            wrap.appendChild(field);
        });
        updateInfoHint();
        el('btn-start-quiz').onclick = submitInfo;
    }
    function updateInfoHint() {
        const i = state.info;
        const base = i && i.job != null && i.industry != null && i.years != null;
        const needJobText = base && i.job === V.JOB_OTHER_INDEX && !(i.jobOther || '').trim();
        const needIndText = base && i.industry === V.INDUSTRY_OTHER_INDEX && !(i.industryOther || '').trim();
        const ready = base && !needJobText && !needIndText;
        el('btn-start-quiz').disabled = !ready;
        if (!base) el('info-hint').textContent = '请完成岗位、行业、工作年限三项后开始';
        else if (needJobText) el('info-hint').textContent = '请填写你的具体岗位后开始';
        else if (needIndText) el('info-hint').textContent = '请填写你的具体行业后开始';
        else el('info-hint').textContent = '信息已就绪，点击开始测评（共 10 道题）';
    }
    function submitInfo() {
        const i = state.info;
        if (i.job == null || i.industry == null || i.years == null) { toast('请先完成岗位、行业、工作年限三项'); return; }
        if (i.job === V.JOB_OTHER_INDEX && !(i.jobOther || '').trim()) { toast('请填写你的具体岗位'); return; }
        if (i.industry === V.INDUSTRY_OTHER_INDEX && !(i.industryOther || '').trim()) { toast('请填写你的具体行业'); return; }
        state.questions = buildQuestionSet(i);
        state.index = 0; state.answers = {};
        saveProgress();
        showPage('quiz');
        renderQuestion();
    }

    /* ---------- 组题（6 核心 + 2 岗位 + 1 行业 + 1 年限 = 10） ---------- */
    function buildQuestionSet(info) {
        info = info || {};
        const set = [];
        (V.CORE_QUESTIONS || []).forEach(q => set.push(q));
        const jq = V.JOB_QUESTIONS[jobKey(info)] || V.JOB_QUESTIONS.other;
        (jq || []).forEach(q => set.push(q));
        const iq = V.INDUSTRY_QUESTIONS[info.industry != null ? info.industry : 9] || V.INDUSTRY_QUESTIONS[9];
        (iq || []).forEach(q => set.push(q));
        const yq = V.YEARS_QUESTIONS[info.years != null ? info.years : 0] || V.YEARS_QUESTIONS[0];
        (yq || []).forEach(q => set.push(q));
        return set;
    }

    /* ---------- 答题 ---------- */
    let transitionLock = false;
    function renderQuestion() {
        const qs = state.questions;
        const q = qs[state.index];
        const total = qs.length;
        el('progress-fill').style.width = (state.index / total * 100) + '%';
        el('progress-label').textContent = (state.index + 1) + ' / ' + total;
        el('btn-prev').disabled = (state.index === 0);
        el('btn-prev').style.visibility = state.index === 0 ? 'hidden' : 'visible';
        el('quiz-type').textContent = '情境选择';
        el('scenario').textContent = q.scenario;
        el('question-text').textContent = q.question;
        const container = el('options-container');
        container.innerHTML = '';
        transitionLock = false;
        const existing = state.answers[q.id];
        const letters = ['A', 'B', 'C', 'D'];
        q.options.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn' + (existing === i ? ' selected' : '');
            btn.innerHTML = '<span class="option-letter">' + letters[i] + '</span><span class="option-text">' + esc(opt.text) + '</span>';
            btn.addEventListener('click', () => {
                if (transitionLock) return;
                state.answers[q.id] = i; saveProgress(); transitionLock = true;
                setTimeout(() => nextQuestion(), 200);
            });
            container.appendChild(btn);
        });
    }
    function nextQuestion() {
        if (state.index < state.questions.length - 1) { state.index++; saveProgress(); renderQuestion(); window.scrollTo({ top: 0 }); }
        else { state.index = state.questions.length; saveProgress(); showPage('loading'); runLoading(); }
    }

    function runLoading() {
        const texts = ['正在结合你的岗位与行业分析…', '识别你的能力优势与证据…', '分析 AI 时代你的岗位变化…', '正在生成你的段位与成长行动卡…'];
        const t = el('loading-text'); let i = 0; t.textContent = texts[0];
        const timer = setInterval(() => {
            i++;
            if (i < texts.length) t.textContent = texts[i];
            else {
                clearInterval(timer);
                const result = calculateResult(state.answers, state.questions);
                result.answers = { ...state.answers };
                result.info = { ...state.info };
                state.result = result; saveResult(result); clearProgress();
                setTimeout(() => { showPage('report'); renderReport(result); }, 300);
            }
        }, 520);
    }

    /* ---------- 评分（对"实际作答的题集"计算满分与归一化） ---------- */
    function computeMaxScores(questionSet) {
        const max = { delivery: 0, ai: 0, portfolio: 0, influence: 0, value: 0, growth: 0 };
        (questionSet || []).forEach(q => {
            const qm = {};
            q.options.forEach(o => Object.entries(o.scores || {}).forEach(([d, v]) => { qm[d] = Math.max(qm[d] || 0, v); }));
            Object.entries(qm).forEach(([d, v]) => { max[d] += v; });
        });
        return max;
    }
    /* 段位 = 行为成熟度（level 1–3 的平均），与六维画像（scores）相互独立。
       avgLevel 1→0 分，2→50 分，3→100 分。 */
    function computeLevelTotal(answers, questionSet) {
        let sum = 0, count = 0;
        (questionSet || []).forEach(q => {
            const ans = answers[q.id];
            if (ans == null || ans === undefined) return;
            const lvl = q.options[ans].level;
            if (typeof lvl === 'number') { sum += lvl; count++; }
        });
        return { sum, count };
    }
    function computeOverall(avgLevel) {
        if (!avgLevel) return 0;
        return Math.max(0, Math.min(100, Math.round((avgLevel - 1) * 50)));
    }
    function computeRank(overall) {
        const o = Math.max(0, Math.min(100, overall));
        if (o >= 75) return 'rank4';
        if (o >= 50) return 'rank3';
        if (o >= 25) return 'rank2';
        return 'rank1';
    }
    function calculateResult(answers, questionSet) {
        answers = answers || {};
        questionSet = questionSet || [];
        const raw = { delivery: 0, ai: 0, portfolio: 0, influence: 0, value: 0, growth: 0 };
        const contributions = { delivery: [], ai: [], portfolio: [], influence: [], value: [], growth: [] };
        questionSet.forEach(q => {
            const ans = answers[q.id];
            if (ans === undefined || ans === null) return;
            const opt = q.options[ans];
            Object.entries(opt.scores || {}).forEach(([d, v]) => {
                raw[d] += v;
                contributions[d].push({ qid: q.id, qtext: q.question, scenario: q.scenario, opt: opt.text, pts: v, source: 'situational' });
            });
        });
        const max = computeMaxScores(questionSet);
        const normalized = {};
        V.DIM_ORDER.forEach(d => { normalized[d] = max[d] > 0 ? Math.round(raw[d] / max[d] * 100) : 0; });
        const order = V.DIM_ORDER.slice().sort((a, b) => normalized[b] - normalized[a] || raw[b] - raw[a] || V.DIM_ORDER.indexOf(a) - V.DIM_ORDER.indexOf(b));
        const insufficient = V.DIM_ORDER.filter(d => (contributions[d] || []).length === 0);
        const primary = V.PROFILE_BY_DIMENSION[order[0]];
        const aux = order.slice(1, 3).map(d => V.PROFILE_BY_DIMENSION[d]);
        const lt = computeLevelTotal(answers, questionSet);
        const avgLevel = lt.count > 0 ? lt.sum / lt.count : 0;
        const overall = computeOverall(avgLevel);
        const rank = computeRank(overall);
        return { raw, max, normalized, contributions, order, primary, aux, insufficient, levelTotal: lt.sum, avgLevel, overall, rank };
    }

    /* ---------- 报告 ---------- */
    function levelOf(s) { if (s >= 70) return '较突出'; if (s >= 45) return '在形成中'; return '值得关注'; }

    function renderReport(result) {
        const profile = V.PROFILES[result.primary];
        const auxProfiles = result.aux.map(id => V.PROFILES[id]);
        const rank = V.RANKS[result.rank];

        // 顶部：三项用户信息（醒目）
        el('report-meta').textContent = metaLabel(result.info);

        // 第一层：段位
        el('rank-badge').textContent = rank.level + ' · ' + rank.name;
        el('rank-badge').style.color = rank.color;
        el('rank-icon').textContent = rank.icon;
        el('rank-tagline').textContent = rank.tagline;
        el('rank-desc').textContent = rank.desc;
        el('rank-focus').textContent = rank.focus;
        el('rank-score').textContent = result.overall + '分';

        // 第二层：优势方向（能力特点，非第二个段位）
        el('report-avatar').textContent = profile.icon;
        el('report-name').textContent = profile.name;
        el('report-tagline').textContent = profile.tagline;
        el('report-intro').textContent = profile.intro;
        el('report-traits').innerHTML = [profile, ...auxProfiles].map((p, i) => '<span class="trait-chip">' + (i === 0 ? '主优势方向 · ' : '辅助优势方向 · ') + p.icon + ' ' + p.name + '</span>').join('');
        el('direction-note').textContent = buildDirectionNote(result, profile, auxProfiles);

        // 第三层：AI 时代发展方向
        el('hero-direction').textContent = buildHeroDirection(result);

        // 02–11
        el('radar-container').innerHTML = buildRadarSVG(result.normalized);
        el('dimension-cards').innerHTML = buildDimensionCards(result);
        el('stage-content').innerHTML = buildStage(result);
        el('strengths-content').innerHTML = buildStrengths(result, profile);
        el('breakthrough-content').innerHTML = buildBreakthrough(result);
        el('ai-content').innerHTML = buildAI(result);
        el('future-content').innerHTML = buildFuture(result, profile);
        el('industry-insight-content').innerHTML = buildIndustryInsight(result);
        el('paths-content').innerHTML = buildPaths(result);
        el('advice-content').innerHTML = buildAdvice(result, profile);
        el('action-card').innerHTML = buildActionCard(result, profile);
        el('materials-content').innerHTML = buildGrowthPack(result);

        // 按钮
        el('btn-save-image').onclick = saveReportImage;
        el('btn-retake').onclick = () => { clearAll(); showPage('home'); initHome(); };
        el('btn-clear').onclick = () => { clearAll(); showPage('home'); initHome(); toast('已清除本地数据'); };

        buildExportDOM(result); // 预渲染导出节点
    }

    function buildSummary(result, profile, auxProfiles, rank) {
        const stage = V.STAGES[result.info.years] || V.STAGES[0];
        return '结合你的岗位（' + jobLabel(result.info) + '）、行业（' + industryLabel(result.info) + '）和 ' + yearsLabel(result.info) + ' 的工作经历，你当前处于「' + rank.level + ' · ' + rank.name + '」段位，主优势方向为「' + profile.name + '」，并带有「' + auxProfiles[0].name + '」「' + auxProfiles[1].name + '」的辅助优势方向。你正处于「' + stage.name + '」。';
    }

    function buildDirectionNote(result, profile, auxProfiles) {
        const topDim = profile.signature;
        const topContribs = (result.contributions[topDim] || []).filter(c => c.source === 'situational');
        const evi = topContribs.length ? '你在情境题中的选择（如「' + topContribs[0].opt + '」）支撑了这一点。' : '';
        return '这些是能力特点，不是第二个段位。主优势方向依据六维得分最高的维度「' + V.DIMENSIONS[topDim].name + '」判断，辅助优势方向为次高的「' + auxProfiles[0].name + '」「' + auxProfiles[1].name + '」。' + evi;
    }

    function buildHeroDirection(result) {
        const p = pickPaths(result);
        const P = V.PATHS[p.first];
        return '综合你的岗位、行业、年限与答题表现，下一阶段更值得优先投入：' + P.icon + ' ' + P.name + '——' + P.fit;
    }

    function buildRadarSVG(scores) {
        const size = 400, cx = size / 2, cy = size / 2, R = 108, n = V.DIM_ORDER.length;
        const angleFor = i => -90 + i * (360 / n);
        const pt = (i, r) => { const a = angleFor(i) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
        const f = v => v.toFixed(1);
        let grid = '';
        [0.25, 0.5, 0.75, 1].forEach(frac => { grid += '<polygon points="' + V.DIM_ORDER.map((_, i) => pt(i, R * frac).map(f).join(',')).join(' ') + '" fill="none" stroke="#E6E8F0" stroke-width="1"/>'; });
        let axes = '';
        V.DIM_ORDER.forEach((_, i) => { const p = pt(i, R); axes += '<line x1="' + cx + '" y1="' + cy + '" x2="' + f(p[0]) + '" y2="' + f(p[1]) + '" stroke="#E6E8F0" stroke-width="1"/>'; });
        const dataPts = V.DIM_ORDER.map((d, i) => pt(i, R * (scores[d] / 100)).map(f).join(',')).join(' ');
        const poly = '<polygon points="' + dataPts + '" fill="rgba(79,70,229,0.16)" stroke="#4F46E5" stroke-width="2" stroke-linejoin="round"/>';
        let dots = '';
        V.DIM_ORDER.forEach((d, i) => { const p = pt(i, R * (scores[d] / 100)); dots += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="3.5" fill="#4F46E5"/>'; });
        let labels = '';
        V.DIM_ORDER.forEach((d, i) => {
            const pName = pt(i, R + 36), anchor = pName[0] < cx - 6 ? 'end' : (pName[0] > cx + 6 ? 'start' : 'middle');
            labels += '<text x="' + f(pName[0]) + '" y="' + f(pName[1]) + '" text-anchor="' + anchor + '" dominant-baseline="middle" font-size="13" fill="#475569" font-weight="600">' + V.DIMENSIONS[d].short + '</text>';
            const pScore = pt(i, R + 54), a2 = pScore[0] < cx - 6 ? 'end' : (pScore[0] > cx + 6 ? 'start' : 'middle');
            labels += '<text x="' + f(pScore[0]) + '" y="' + f(pScore[1]) + '" text-anchor="' + a2 + '" dominant-baseline="middle" font-size="12" fill="#94A3B8">' + scores[d] + '</text>';
        });
        return '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="六维能力雷达图">' + grid + axes + poly + dots + labels + '</svg>';
    }

    function buildDimensionCards(result) {
        return V.DIM_ORDER.map(d => {
            const dim = V.DIMENSIONS[d]; const s = result.normalized[d];
            const insuff = result.insufficient.includes(d) ? ' <span class="badge badge-insufficient">尚需更多场景验证</span>' : '';
            const anchor = dim.anchors[Math.min(2, Math.floor(s / 34))];
            return '<div class="dim-card">' +
                '<div class="dim-card-head"><span class="dim-card-icon">' + dim.icon + '</span><span class="dim-card-name">' + dim.name + '</span><span class="dim-card-score" style="color:' + dim.color + '">' + s + '</span></div>' +
                '<div class="dim-card-bar"><i style="width:' + s + '%;background:' + dim.color + '"></i></div>' +
                '<div class="dim-card-desc">' + esc(dim.desc) + '。<b>当前表现：</b>' + esc(anchor) + insuff + '</div></div>';
        }).join('');
    }

    function evidenceHTML(list, maxN) {
        if (!list || !list.length) return '';
        const items = list.slice().sort((a, b) => b.pts - a.pts).slice(0, maxN);
        return '<div class="evidence"><strong>你的依据：</strong>' + items.map(e => '在「' + esc(e.qtext) + '」中，你选择了「' + esc(e.opt) + '」').join('；') + '。</div>';
    }

    /* 03 职业发展阶段 */
    function buildStage(result) {
        const stage = V.STAGES[result.info.years] || V.STAGES[0];
        const jb = jobOf(result.info);
        const ind = industryOf(result.info);
        const scene = V.INDUSTRY_SCENE[result.info.industry] || V.INDUSTRY_SCENE[9];
        const feats = stage.features.map(f => '<li>' + esc(f) + '</li>').join('');
        return '<div class="block"><h4>📍 你现在大致处于：' + esc(stage.name) + '</h4><p>结合 ' + yearsLabel(result.info) + ' 的「' + esc(jb.name) + '」岗位与「' + esc(ind.name) + '」行业背景，这一阶段的典型特征包括：</p><ul class="report-list">' + feats + '</ul></div>' +
            '<div class="block"><h4>🧭 为什么这样判断</h4><p>' + esc(stage.judge) + ' 在「' + esc(ind.name) + '」行业，这些特征会具体表现为：' + esc(jb.coreDuty.join('、')) + ' 等方面的实际节奏。</p><p style="margin-top:8px;color:var(--ink-3)">' + esc(scene) + '</p></div>';
    }

    /* 04 隐藏优势 */
    function buildStrengths(result, profile) {
        const topDim = profile.signature;
        const topContribs = (result.contributions[topDim] || []).filter(c => c.source === 'situational');
        let html = '<div class="block" style="border-left:3px solid ' + V.DIMENSIONS[topDim].color + '"><h4><span class="tier tier-found">有依据</span>你最值得发挥的优势</h4><p>' +
            V.DIMENSIONS[topDim].name + '是你最突出的信号——' + (topContribs.length ? '你多次在真实情境中选择以这种方式推进（如「' + esc(topContribs[0].opt) + '」）。' : '') +
            '在现实工作中，它表现为：' + profile.strengths[0].detail + '</p>' + evidenceHTML(topContribs, 2) + '</div>';
        profile.strengths.slice(1).forEach(s => { html += '<div class="block"><h4><span class="tier tier-infer">值得关注</span>' + esc(s.title) + '</h4><p>' + esc(s.detail) + '</p></div>'; });
        html += '<div class="block" style="border-left:3px solid #059669"><h4>💎 这些优势未来的价值</h4><p>' + esc(profile.tagline) + '。随着 AI 承担越来越多标准化的执行，你的「' + profile.strengths[0].title + '」会越来越稀缺——因为它背后是判断、取舍和对自己交付的负责，这是工具无法替代的部分。</p></div>';
        return html;
    }

    /* 05 突破方向 */
    function buildBreakthrough(result) {
        const low = result.order.slice().reverse().slice(0, 2);
        const blocks = low.map(d => {
            const dim = V.DIMENSIONS[d];
            const s = result.normalized[d];
            const cur = dim.anchors[Math.min(2, Math.floor(s / 34))];
            const next = dim.anchors[Math.min(2, Math.floor(s / 34) + 1)];
            return '<div class="block"><h4><span class="tier tier-confirm">需关注</span>' + esc(dim.name) + '</h4>' +
                '<p>这一维度在本次测评中的信号相对较弱（' + s + ' 分），不代表你不具备，只说明它目前不是你的主要发力点。</p>' +
                '<p><strong>为什么值得提升：</strong>' + esc(dim.desc) + '，它会直接影响 ' + esc(jobOf(result.info).name) + ' 岗位在关键节点（资源冲突 / 成果被看见 / 长期发展）的顺畅度。</p>' +
                '<p><strong>升级前后的区别：</strong>从「' + esc(cur) + '」升级到「' + esc(next) + '」。</p>' + evidenceHTML(result.contributions[d], 1) + '</div>';
        }).join('');
        return blocks;
    }

    /* 06 AI 时代价值变化 */
    function buildAI(result) {
        const jb = jobOf(result.info);
        const scene = V.INDUSTRY_SCENE[result.info.industry] || V.INDUSTRY_SCENE[9];
        const aiScore = result.normalized.ai;
        let aiLens = '';
        if (aiScore >= 60) aiLens = '你对 AI 保持着主动适应的姿态，这与岗位变化方向是匹配的，可以继续把 AI 用进更核心的环节。';
        else if (aiScore >= 35) aiLens = '你正在适应 AI，但还有更主动的空间——这不是落后，而是一个近期回报较高的可把握信号。';
        else aiLens = '你与 AI 之间还有一段距离，这只是一次提醒而非评判：主动靠近一步，往往是近期回报较高的投入。';
        const topDim = result.order[0];
        const aiContribs = (result.contributions.ai || []).filter(c => c.source === 'situational');
        const why = aiContribs.length ? '这个判断来自你在情境题中的实际选择：' + aiContribs.slice(0, 2).map(c => '「' + c.opt + '」').join('、') + '。' : '';
        return '<div class="block"><h4>📌 你的岗位：' + esc(jb.name) + '</h4><p>核心职责：' + esc(jb.coreDuty.join('、')) + '。</p></div>' +
            '<div class="block"><h4>🤖 可能被 AI 自动化的部分</h4><p>' + esc(jb.aiAutomated) + '。</p></div>' +
            '<div class="block"><h4>⚡ 会被 AI 增强的部分</h4><p>' + esc(jb.aiEnhanced) + '。</p></div>' +
            '<div class="block"><h4>💡 哪些能力会更有价值</h4><p>' + esc(jb.humanValue) + '</p></div>' +
            '<div class="block"><h4>🧭 你如何用 AI 增强自己的优势</h4><p>你的突出能力是「' + esc(V.DIMENSIONS[topDim].name) + '」。结合它，你可以把 AI 作为「省时间的杠杆」，把省下的时间更多投向 ' + esc(V.DIMENSIONS[topDim].desc) + ' 这类更难被替代的工作。' + esc(aiLens) + '</p><p style="margin-top:8px">' + esc(why) + '</p></div>' +
            '<div class="block"><h4>🏭 行业中的实际场景（示例）</h4><p>' + esc(scene) + '</p></div>';
    }

    /* 07 未来 3–5 年方向 */
    function buildFuture(result, profile) {
        const jb = jobOf(result.info);
        const ind = industryOf(result.info);
        const scene = V.INDUSTRY_SCENE[result.info.industry] || V.INDUSTRY_SCENE[9];
        const top = result.order.slice(0, 3).map(d => V.DIMENSIONS[d].name).join('、');
        return '<div class="block"><h4>📈 岗位发展趋势</h4><p>' + esc(jb.name) + ' 未来更可能向：' + esc(jb.evolveTo) + ' 演进。</p></div>' +
            '<div class="block"><h4>🏭 行业背景的影响</h4><p>' + esc(ind.context) + '</p><p style="margin-top:8px;color:var(--ink-3)">' + esc(scene) + '</p></div>' +
            '<div class="block"><h4>✅ 你已经具备的能力</h4><p>本次测评中较突出的是：' + esc(top) + '（优势方向：' + profile.name + '）。这些是你继续往前走的底子。</p></div>' +
            '<div class="block"><h4>🎯 未来需要储备的能力</h4><p>' + esc(jb.need.join('、')) + '。它们决定你在下一阶段能不能承担更大的责任和机会。</p></div>' +
            '<div class="block"><h4>🔭 可能的机会与风险</h4><p><strong>机会：</strong>' + esc(ind.opportunity) + ' <strong>风险：</strong>' + esc(ind.risk) + '</p></div>';
    }

    /* 08 行业与岗位参考（外部依据 × 个人测评） */
    function matchKnowledge(info) {
        const ind = (info && info.industry != null) ? info.industry : 9;
        const jk = jobKey(info);
        const pick = arr => (arr || []).filter(item => {
            const indOk = item.industries === 'all' || (Array.isArray(item.industries) && item.industries.indexOf(ind) >= 0);
            const roleOk = item.roles === 'all' || (Array.isArray(item.roles) && item.roles.indexOf(jk) >= 0);
            return indOk && roleOk;
        });
        return { reports: pick(V.K_REPORTS), trends: pick(V.K_TRENDS), cases: pick(V.K_CASES), talent: pick(V.K_TALENT), standards: pick(V.K_STANDARDS) };
    }
    function citeText(src) {
        const meta = [src.org, src.date].filter(Boolean).join('，');
        return '《' + src.title + '》' + (meta ? '（' + meta + '）' : '');
    }
    function cite(src) {
        let s = esc(citeText(src));
        if (src.url) s += ' <a href="' + esc(src.url) + '" target="_blank" rel="noopener" class="src-link">[原文]</a>';
        return s;
    }
    function personalFinding(result) {
        const top = result.order[0], low = result.order[result.order.length - 1];
        const topC = (result.contributions[top] || [])[0];
        return '结合你本次测评：你在「' + V.DIMENSIONS[top].name + '」方面表现相对突出' + (topC ? '（如你选择了「' + topC.opt + '」）' : '') + '，而「' + V.DIMENSIONS[low].name + '」还有提升空间（当前 ' + result.normalized[low] + ' 分）。';
    }
    function buildIndustryInsight(result) {
        const ind = industryOf(result.info);
        const jb = jobOf(result.info);
        const k = matchKnowledge(result.info);
        const p = pickPaths(result);
        const firstPath = V.PATHS[p.first];
        let html = '';
        const specReport = k.reports.find(r => Array.isArray(r.industries));
        if (specReport) {
            html += '<div class="block"><h4>📊 行业研究报告</h4><p>' + cite(specReport) + '</p><p style="margin-top:6px">' + esc(specReport.finding) + '</p><p style="margin-top:6px"><strong>可支持结论：</strong>' + esc(specReport.support) + '</p></div>';
        } else {
            html += '<div class="block"><h4>📊 行业研究报告</h4><p style="color:var(--ink-3)">「' + esc(ind.name) + '」行业暂缺专项公开报告（截至 2026-12-14 采集），以下为通用 AI / 数字化趋势参考，不强行套用其他行业结论。</p></div>';
        }
        k.trends.slice(0, 2).forEach(t => { html += '<div class="block"><h4>📈 趋势 · ' + esc(t.org) + '</h4><p>' + cite(t) + '</p><p style="margin-top:6px">' + esc(t.finding) + '</p></div>'; });
        if (k.cases.length) {
            html += '<div class="block"><h4>🏢 企业标杆实践</h4><ul class="report-list">' + k.cases.slice(0, 2).map(c => '<li>' + cite(c) + '——' + esc(c.finding) + '</li>').join('') + '</ul></div>';
        } else {
            html += '<div class="block"><h4>🏢 企业标杆实践</h4><p style="color:var(--ink-3)">该行业暂缺可核验的公开企业案例（截至 2026-12-14 采集），不引用其他行业案例替代。</p></div>';
        }
        if (k.talent.length) {
            html += '<div class="block"><h4>👥 人才市场观察（招聘样本，非全市场结论）</h4>' + k.talent.map(t => '<p>' + cite(t) + '</p><p style="margin-top:4px">' + esc(t.finding) + '</p>').join('') + '</div>';
        }
        if (k.standards.length) {
            html += '<div class="block"><h4>📚 专业标准</h4><ul class="report-list">' + k.standards.slice(0, 3).map(s => '<li>' + cite(s) + '</li>').join('') + '</ul></div>';
        }
        const anchor = specReport || k.trends[0] || k.reports[0];
        if (anchor) {
            html += '<div class="block block-insight"><h4>💡 关键洞察：这些变化与你的关系</h4>' +
                '<p><strong>【外部依据】</strong>' + cite(anchor) + '：' + esc(anchor.finding) + '</p>' +
                '<p><strong>【岗位影响】</strong>' + esc(anchor.support) + '，这也直接影响「' + esc(jb.name) + '」岗位的日常。' + '</p>' +
                '<p><strong>【个人测评发现】</strong>' + esc(personalFinding(result)) + '</p>' +
                '<p><strong>【发展建议】</strong>结合以上，建议你下一阶段优先投入「' + firstPath.icon + ' ' + esc(firstPath.name) + '」：' + esc(firstPath.action30) + '</p>' +
                '<p><strong>【未来价值】</strong>逐步提升这项能力，有助于你在' + esc(ind.name) + '行业的变化中保持适应力，增强未来岗位竞争中的选择空间。</p>' +
                '</div>';
        }
        return html;
    }

    /* 09 发展路径（A/B/C） */
    function pathAffinity(result) {
        const n = result.normalized;
        const jk = jobKey(result.info);
        let aff = {
            A: Math.round(0.6 * n.delivery + 0.2 * n.value + 0.2 * n.growth),
            B: Math.round(0.5 * n.portfolio + 0.35 * n.influence + 0.15 * n.value),
            C: Math.round(0.7 * n.ai + 0.15 * n.growth + 0.15 * n.delivery)
        };
        // 轻量岗位先验：技术/产品偏专业深耕，PM/管理者偏统筹管理
        if (['tech', 'product'].includes(jk)) aff.A += 8;
        if (['pmo', 'project', 'teamLead', 'deptHead'].includes(jk)) aff.B += 8;
        return aff;
    }
    function pickPaths(result) {
        const aff = pathAffinity(result);
        const order = ['A', 'B', 'C'].slice().sort((a, b) => aff[b] - aff[a]);
        const first = order[0], second = order[1], deprioritized = order[2];
        const spread = aff[first] - aff[second];
        let note = '';
        if (spread <= 6) note = '你的三项能力相对均衡，本次判断的优先级差异不大，建议你结合实际兴趣与当前岗位需要来选择，不必执着于排名。';
        else if (result.insufficient.length) note = '部分维度信号偏弱，以上建议基于已有证据，仍建议结合你的真实工作环境进一步验证。';
        return { aff, first, second, deprioritized, note };
    }
    function buildPaths(result) {
        const p = pickPaths(result);
        const P = V.PATHS;
        const row = (key, tag) => {
            const d = P[key];
            return '<div class="block" style="border-left:3px solid ' + d.color + '"><h4>' + d.icon + ' ' + tag + '：' + esc(d.name) + '（亲和度 ' + p.aff[key] + '）</h4>' +
                '<p><strong>为什么：</strong>' + esc(d.fit) + '</p>' +
                '<p><strong>需要储备：</strong>' + esc(d.need.join('、')) + '</p>' +
                '<p><strong>30 天行动：</strong>' + esc(d.action30) + '</p></div>';
        };
        let html = row(p.first, '第一优先') + row(p.second, '第二优先');
        html += '<div class="block" style="border-left:3px solid #CBD5E1"><h4>⏸️ 暂时不必优先投入：' + esc(P[p.deprioritized].name) + '</h4><p>不是说这条路不好，而是基于你当前的测评结果，它对你现阶段的边际收益相对较低。等前两项更稳固后再回来也不迟。</p></div>';
        if (p.note) html += '<div class="block"><h4>⚠️ 判断边界</h4><p>' + esc(p.note) + '</p></div>';
        return html;
    }

    /* 09 成长建议（结合岗位给出具体、可执行的动作） */
    function buildAdvice(result, profile) {
        const p = pickPaths(result);
        const lowDim = result.order[result.order.length - 1];
        const low = V.DIMENSIONS[lowDim];
        const firstPath = V.PATHS[p.first];
        const jadv = V.JOB_ADVICE[jobKey(result.info)] || V.JOB_ADVICE.other;
        const jb = jobOf(result.info);
        const items = [
            { icon: '1️⃣', title: '先做（30 天）· ' + firstPath.action30, detail: '来自你的第一优先方向「' + firstPath.name + '」，能在 30 天内看到结果。' },
            { icon: '2️⃣', title: jadv[0].do, detail: '针对「' + jb.name + '」的具体动作。' + jadv[0].gain + '。' },
            { icon: '3️⃣', title: jadv[1].do, detail: jadv[1].gain + '；同时把「' + low.name + '」（当前 ' + result.normalized[lowDim] + ' 分）补到不影响你往前走。' }
        ];
        let html = '<div class="block"><h4>📌 建议的优先级排序</h4><p>基于你的岗位（' + esc(jb.name) + '）、阶段和答题表现，把行动按"先做什么、暂时不必优先做什么"排好：</p></div>';
        items.forEach(it => { html += '<div class="block"><h4>' + it.icon + ' ' + esc(it.title) + '</h4><p>' + esc(it.detail) + '</p></div>'; });
        html += '<div class="block" style="border-left:3px solid #CBD5E1"><h4>⏸️ 暂时不必优先做</h4><p>' + esc(V.PATHS[p.deprioritized].name) + ' 可以放一放；在「' + esc(profile.name) + '」这个优势方向没站稳之前，不建议同时铺开太多线，避免精力被稀释。</p></div>';
        return html;
    }

    /* 11 行动卡（7 项） */
    function buildActionCard(result, profile) {
        const topDim = profile.signature;
        const lowest = result.order[result.order.length - 1];
        const p = pickPaths(result);
        const firstPath = V.PATHS[p.first];
        const lowDim = V.DIMENSIONS[lowest];
        const book = V.K_BOOKS[lowest] || V.K_BOOKS.delivery;
        const learn = V.K_LEARNING[lowest] || V.K_LEARNING.delivery;
        const rows = [
            { icon: '💪', label: '当前最值得发挥的优势', text: profile.name + '：' + profile.strengths[0].title },
            { icon: '📈', label: '最值得补充的一项能力', text: lowDim.name },
            { icon: '⚡', label: '未来 30 天的一项行动', text: firstPath.action30 },
            { icon: '🏗', label: '值得长期沉淀的资产', text: '一套属于你的' + V.DIMENSIONS[topDim].short + '方法与成果案例集' },
            { icon: '📖', label: '推荐阅读（一本书）', text: book.title + '（' + book.author + '）· ' + book.theme },
            { icon: '🎓', label: '推荐学习（课程主题）', text: learn.course },
            { icon: '🛠', label: '推荐实践（方法 / 工具）', text: learn.practice }
        ];
        return '<div class="action-card-title">下一阶段，从这里开始</div><div class="action-card-sub">基于你的岗位、行业、年限与答题表现，为你挑出最值得先做的事</div>' +
            rows.map(r => '<div class="action-row"><div class="action-row-icon">' + r.icon + '</div><div class="action-row-body"><div class="action-row-label">' + r.label + '</div><div class="action-row-text">' + esc(r.text) + '</div></div></div>').join('');
    }

    /* 12 成长加速包（按岗位 + 路径 + 短板差异化匹配，含书/课程/实践） */
    function buildGrowthPack(result) {
        const p = pickPaths(result);
        const key = p.first;
        const def = V.MATERIALS_DEF[key];
        const cfg = V.MATERIALS[key] || {};
        const title = cfg.title || def.title;
        const url = cfg.url || '';
        const jb = jobOf(result.info);
        const jadv = V.JOB_ADVICE[jobKey(result.info)] || V.JOB_ADVICE.other;
        const lowDim = result.order[result.order.length - 1];
        const book = V.K_BOOKS[lowDim] || V.K_BOOKS.delivery;
        const learn = V.K_LEARNING[lowDim] || V.K_LEARNING.delivery;
        const items = def.items.map(i => '<li>' + esc(i) + '</li>').join('');
        const roleItem = '<li>岗位专项 · ' + esc(jb.name) + '：' + esc(jadv[0].do) + '</li>';
        const weakItem = '<li>短板专项 · ' + esc(V.DIMENSIONS[lowDim].name) + '：' + esc(learn.practice) + '</li>';
        const bookItem = '<li>推荐阅读 · ' + esc(book.title) + '（' + esc(book.author) + '）</li>';
        const courseItem = '<li>学习主题 · ' + esc(learn.course) + '（参考标准：' + esc(learn.standard) + '）</li>';
        let html = '<div class="block"><h4>' + def.icon + ' 为你匹配的成长加速包：' + esc(title) + '</h4><p>' + esc(def.desc) + '</p><ul class="report-list">' + items + roleItem + weakItem + bookItem + courseItem + '</ul></div>';
        html += '<div class="block"><h4>🎯 为什么推荐这套组合</h4><p>' + esc(book.why) + ' 同时针对你的短板「' + esc(V.DIMENSIONS[lowDim].name) + '」（当前 ' + result.normalized[lowDim] + ' 分），补到不影响你往前走即可。</p></div>';
        if (url) {
            html += '<div class="block"><a href="' + esc(url) + '" target="_blank" rel="noopener" class="material-link">下载这份资料</a></div>';
        } else {
            html += '<div class="block" style="border-left:3px solid #CBD5E1"><p style="color:var(--ink-3)">📎 资料文件与下载链接正在准备中（待配置）。以上书籍、课程主题与实践工具均为公开可得的真实资源，可自行搜索获取，不影响核心测评结果。</p></div>';
        }
        return html;
    }
    /* 供导出节点与报告复用：成长加速包标题与条目 */
    function growthPackInfo(result) {
        const p = pickPaths(result);
        const key = p.first;
        const def = V.MATERIALS_DEF[key];
        const cfg = V.MATERIALS[key] || {};
        const jb = jobOf(result.info);
        const jadv = V.JOB_ADVICE[jobKey(result.info)] || V.JOB_ADVICE.other;
        const lowDim = result.order[result.order.length - 1];
        const book = V.K_BOOKS[lowDim] || V.K_BOOKS.delivery;
        const learn = V.K_LEARNING[lowDim] || V.K_LEARNING.delivery;
        return {
            title: cfg.title || def.title,
            items: def.items.concat([
                '岗位专项 · ' + jb.name + '：' + jadv[0].do,
                '短板专项 · ' + V.DIMENSIONS[lowDim].name + '：' + learn.practice,
                '推荐阅读 · ' + book.title + '（' + book.author + '）',
                '学习主题 · ' + learn.course
            ])
        };
    }

    /* ---------- 一键保存报告图片（html2canvas 本地生成，不上传） ---------- */
    function buildExportDOM(result) {
        const root = el('export-root');
        if (!root) return;
        const profile = V.PROFILES[result.primary];
        const auxProfiles = result.aux.map(id => V.PROFILES[id]);
        const rank = V.RANKS[result.rank];
        const radarData = radarToDataURL(result.normalized);
        const p = pickPaths(result);
        const gp = growthPackInfo(result);

        const dimRows = V.DIM_ORDER.map(d => {
            const dim = V.DIMENSIONS[d]; const s = result.normalized[d];
            return '<div class="ex-dim"><div class="ex-dim-top"><span class="ex-dim-name">' + dim.icon + ' ' + dim.name + '</span><span class="ex-dim-score" style="color:' + dim.color + '">' + s + '</span></div><div class="ex-bar"><i style="width:' + s + '%;background:' + dim.color + '"></i></div></div>';
        }).join('');

        const strengths = profile.strengths.map(s => '<div class="ex-item"><div class="ex-item-title">· ' + esc(s.title) + '</div><div class="ex-item-body">' + esc(s.detail) + '</div></div>').join('');
        const low = result.order.slice().reverse().slice(0, 2);
        const breakthrough = low.map(d => '<div class="ex-item"><div class="ex-item-title">· ' + esc(V.DIMENSIONS[d].name) + '</div><div class="ex-item-body">' + esc(V.DIMENSIONS[d].desc) + '，从「' + esc(V.DIMENSIONS[d].anchors[Math.min(2, Math.floor(result.normalized[d] / 34))]) + '」升级到「' + esc(V.DIMENSIONS[d].anchors[Math.min(2, Math.floor(result.normalized[d] / 34) + 1)]) + '」。</div></div>').join('');
        const jb = jobOf(result.info);
        const ind = industryOf(result.info);
        const P = V.PATHS;
        const stage = V.STAGES[result.info.years] || V.STAGES[0];
        const k = matchKnowledge(result.info);
        const specReport = k.reports.find(r => Array.isArray(r.industries));
        const anchor = specReport || k.trends[0] || k.reports[0];
        const insightItems = [];
        if (specReport) insightItems.push('<div class="ex-item"><div class="ex-item-title">· 行业研究报告</div><div class="ex-item-body">' + esc(citeText(specReport)) + '：' + esc(specReport.finding) + '</div></div>');
        else insightItems.push('<div class="ex-item"><div class="ex-item-title">· 行业研究报告</div><div class="ex-item-body">该行业暂缺专项公开报告，以下为通用趋势参考。</div></div>');
        k.trends.slice(0, 1).forEach(t => insightItems.push('<div class="ex-item"><div class="ex-item-title">· 趋势 · ' + esc(t.org) + '</div><div class="ex-item-body">' + esc(citeText(t)) + '：' + esc(t.finding) + '</div></div>'));
        if (k.cases.length) insightItems.push('<div class="ex-item"><div class="ex-item-title">· 企业标杆实践</div><div class="ex-item-body">' + esc(citeText(k.cases[0])) + '：' + esc(k.cases[0].finding) + '</div></div>');
        if (k.talent.length) insightItems.push('<div class="ex-item"><div class="ex-item-title">· 人才市场观察</div><div class="ex-item-body">' + esc(k.talent[0].finding) + '</div></div>');
        if (anchor) insightItems.push('<div class="ex-item"><div class="ex-item-title">· 与你的关系</div><div class="ex-item-body">' + esc(personalFinding(result)) + '</div></div>');

        const html = '' +
            '<div class="ex-head">' +
                '<div class="ex-brand">《项目管理的段位测评报告》</div>' +
                '<div class="ex-meta">' + esc(metaLabel(result.info)) + '</div>' +
                '<div class="ex-meta-sub">' + esc(ind.name) + '｜' + esc(jobLabel(result.info)) + '｜' + esc(yearsLabel(result.info)) + '</div>' +
            '</div>' +
            '<div class="ex-card">' +
                '<div class="ex-section-title">01 · 我的项目管理段位</div>' +
                '<div class="ex-rank-row"><span class="ex-rank-badge" style="background:' + rank.color + '">' + rank.level + ' · ' + rank.name + '</span><span class="ex-rank-score">' + result.overall + ' 分</span></div>' +
                '<div class="ex-rank-tag">' + esc(rank.tagline) + '</div>' +
                '<div class="ex-rank-desc">' + esc(rank.desc) + '</div>' +
                '<div class="ex-profile">主优势方向：' + profile.icon + ' ' + esc(profile.name) + '　辅助优势方向：' + auxProfiles.map(a => a.icon + ' ' + esc(a.name)).join('、') + '</div>' +
                '<div class="ex-summary">' + esc(buildDirectionNote(result, profile, auxProfiles)) + '</div>' +
                '<div class="ex-item"><div class="ex-item-title">第三层 · AI 时代发展方向</div><div class="ex-item-body">' + esc(buildHeroDirection(result)) + '</div></div>' +
            '</div>' +
            '<div class="ex-card">' +
                '<div class="ex-section-title">02 · 六维能力评估</div>' +
                '<div class="ex-radar"><img src="' + radarData + '" alt="六维雷达图" style="width:100%;height:auto;display:block"></div>' +
                dimRows +
            '</div>' +
            '<div class="ex-card">' +
                '<div class="ex-section-title">03 · 我的职业发展阶段</div>' +
                '<div class="ex-item"><div class="ex-item-title">' + esc(stage.name) + '</div><div class="ex-item-body">' + esc(stage.judge) + ' 当前阶段的典型特征：' + esc(stage.features.join('；')) + '。</div></div>' +
            '</div>' +
            '<div class="ex-card">' +
                '<div class="ex-section-title">04 · 我的隐藏优势</div>' +
                strengths +
                '<div class="ex-item"><div class="ex-item-title">· 优势的未来价值</div><div class="ex-item-body">' + esc(profile.tagline) + '。随着 AI 承担更多标准化的执行，你的「' + esc(profile.strengths[0].title) + '」会越来越稀缺。</div></div>' +
            '</div>' +
            '<div class="ex-card">' +
                '<div class="ex-section-title">05 · 下一阶段的突破方向</div>' +
                breakthrough +
            '</div>' +
            '<div class="ex-card">' +
                '<div class="ex-section-title">06 · AI 时代的价值变化</div>' +
                '<div class="ex-item"><div class="ex-item-title">· 可能被 AI 自动化</div><div class="ex-item-body">' + esc(jb.aiAutomated) + '。</div></div>' +
                '<div class="ex-item"><div class="ex-item-title">· 会被 AI 增强</div><div class="ex-item-body">' + esc(jb.aiEnhanced) + '。</div></div>' +
                '<div class="ex-item"><div class="ex-item-title">· 哪些能力更有价值</div><div class="ex-item-body">' + esc(jb.humanValue) + '</div></div>' +
            '</div>' +
            '<div class="ex-card">' +
                '<div class="ex-section-title">07 · 未来 3–5 年发展方向</div>' +
                '<div class="ex-item"><div class="ex-item-title">· 岗位趋势</div><div class="ex-item-body">' + esc(jb.name) + ' 未来更可能向：' + esc(jb.evolveTo) + ' 演进。</div></div>' +
                '<div class="ex-item"><div class="ex-item-title">· 行业影响</div><div class="ex-item-body">' + esc(ind.context) + '</div></div>' +
                '<div class="ex-item"><div class="ex-item-title">· 机会与风险</div><div class="ex-item-body">机会：' + esc(ind.opportunity) + ' 风险：' + esc(ind.risk) + '</div></div>' +
            '</div>' +
            '<div class="ex-card">' +
                '<div class="ex-section-title">08 · 行业与岗位参考</div>' +
                insightItems.join('') +
            '</div>' +
            '<div class="ex-card">' +
                '<div class="ex-section-title">09 · 未来发展路径推荐</div>' +
                '<div class="ex-item"><div class="ex-item-title">第一优先 · ' + esc(P[p.first].name) + '</div><div class="ex-item-body">' + esc(P[p.first].action30) + '</div></div>' +
                '<div class="ex-item"><div class="ex-item-title">第二优先 · ' + esc(P[p.second].name) + '</div><div class="ex-item-body">' + esc(P[p.second].desc) + '</div></div>' +
                '<div class="ex-item"><div class="ex-item-title">暂时不必优先 · ' + esc(P[p.deprioritized].name) + '</div><div class="ex-item-body">' + esc(P[p.deprioritized].desc) + '</div></div>' +
            '</div>' +
            '<div class="ex-card">' +
                '<div class="ex-section-title">10 · 成长行动建议</div>' +
                '<div class="ex-item"><div class="ex-item-title">· 未来 30 天</div><div class="ex-item-body">' + esc(P[p.first].action30) + '</div></div>' +
                '<div class="ex-item"><div class="ex-item-title">· 最值得补齐的能力</div><div class="ex-item-body">' + esc(V.DIMENSIONS[low[0]].name) + '</div></div>' +
            '</div>' +
            '<div class="ex-card">' +
                '<div class="ex-section-title">11 · 个人成长行动卡</div>' +
                '<div class="ex-item"><div class="ex-item-title">· 当前最值得发挥的优势</div><div class="ex-item-body">' + esc(profile.name + '：' + profile.strengths[0].title) + '</div></div>' +
                '<div class="ex-item"><div class="ex-item-title">· 最值得补充的一项能力</div><div class="ex-item-body">' + esc(V.DIMENSIONS[low[0]].name) + '</div></div>' +
                '<div class="ex-item"><div class="ex-item-title">· 未来 30 天的一项行动</div><div class="ex-item-body">' + esc(P[p.first].action30) + '</div></div>' +
                '<div class="ex-item"><div class="ex-item-title">· 值得长期沉淀的职业资产</div><div class="ex-item-body">' + esc('一套属于你的' + V.DIMENSIONS[profile.signature].short + '方法与成果案例集') + '</div></div>' +
                '<div class="ex-item"><div class="ex-item-title">· 推荐阅读</div><div class="ex-item-body">' + esc((V.K_BOOKS[low[0]] || V.K_BOOKS.delivery).title + '（' + (V.K_BOOKS[low[0]] || V.K_BOOKS.delivery).author + '）') + '</div></div>' +
                '<div class="ex-item"><div class="ex-item-title">· 推荐学习</div><div class="ex-item-body">' + esc((V.K_LEARNING[low[0]] || V.K_LEARNING.delivery).course) + '</div></div>' +
                '<div class="ex-item"><div class="ex-item-title">· 推荐实践</div><div class="ex-item-body">' + esc((V.K_LEARNING[low[0]] || V.K_LEARNING.delivery).practice) + '</div></div>' +
            '</div>' +
            '<div class="ex-card">' +
                '<div class="ex-section-title">12 · 成长加速包</div>' +
                '<div class="ex-item"><div class="ex-item-title">· ' + esc(gp.title) + '</div><div class="ex-item-body">' + esc(gp.items.join('；')) + '</div></div>' +
            '</div>' +
            '<div class="ex-foot">《项目管理的段位测评报告》 · 看清当前段位，找到下一阶段的能力突破口</div>';

        root.innerHTML = html;
        return html;
    }

    function radarToDataURL(scores) {
        try {
            const size = 400, cx = size / 2, cy = size / 2, R = 100, n = V.DIM_ORDER.length;
            const canvas = document.createElement('canvas');
            canvas.width = size; canvas.height = size;
            const ctx = canvas.getContext('2d');
            const angleFor = i => -90 + i * (360 / n);
            const pt = (i, r) => { const a = angleFor(i) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
            ctx.clearRect(0, 0, size, size);
            ctx.strokeStyle = '#E6E8F0'; ctx.lineWidth = 1;
            [0.25, 0.5, 0.75, 1].forEach(frac => {
                ctx.beginPath();
                V.DIM_ORDER.forEach((_, i) => { const p = pt(i, R * frac); i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); });
                ctx.closePath(); ctx.stroke();
            });
            V.DIM_ORDER.forEach((_, i) => { const p = pt(i, R); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p[0], p[1]); ctx.stroke(); });
            ctx.beginPath();
            V.DIM_ORDER.forEach((d, i) => { const p = pt(i, R * (scores[d] / 100)); i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); });
            ctx.closePath();
            ctx.fillStyle = 'rgba(79,70,229,0.16)'; ctx.fill();
            ctx.strokeStyle = '#4F46E5'; ctx.lineWidth = 2; ctx.stroke();
            ctx.font = '600 13px "PingFang SC","Microsoft YaHei",sans-serif';
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            V.DIM_ORDER.forEach((d, i) => {
                const pName = pt(i, R + 24);
                ctx.fillStyle = '#475569';
                ctx.fillText(V.DIMENSIONS[d].short, pName[0], pName[1]);
                const pScore = pt(i, R + 40);
                ctx.fillStyle = '#94A3B8'; ctx.font = '12px "PingFang SC","Microsoft YaHei",sans-serif';
                ctx.fillText(scores[d] + '', pScore[0], pScore[1]);
                ctx.font = '600 13px "PingFang SC","Microsoft YaHei",sans-serif';
            });
            return canvas.toDataURL('image/png');
        } catch (e) { return ''; }
    }

    function saveReportImage() {
        const btn = el('btn-save-image');
        const root = el('export-root');
        if (!root) { toast('导出节点未找到'); return; }
        const busy = txt => { if (btn) { btn.disabled = true; btn.textContent = txt; } };
        const ready = () => { if (btn) { btn.disabled = false; btn.textContent = '一键保存我的测评报告'; } };
        busy('正在生成…');
        // 等待字体与图片资源
        const waitFonts = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
        waitFonts.then(() => {
            const images = Array.from(root.querySelectorAll('img'));
            return Promise.all(images.map(img => img.complete ? Promise.resolve() : new Promise(res => { img.onload = res; img.onerror = res; })));
        }).then(() => {
            return html2canvas(root, {
                scale: Math.min(2, Math.max(2, window.devicePixelRatio || 1)),
                backgroundColor: '#F6F7FB',
                useCORS: true,
                logging: false,
                windowWidth: root.scrollWidth
            });
        }).then(canvas => {
            finishExport(canvas);
            ready();
        }).catch(err => {
            ready();
            console.error('图片生成失败', err);
            toast('图片生成失败，请重试');
        });
    }

    function finishExport(canvas) {
        const height = canvas.height;
        const MAX_H = 16000;
        if (height > MAX_H) {
            // 太长则分段
            segmentExport(canvas);
            return;
        }
        const dataUrl = canvas.toDataURL('image/png');
        const filename = '项目管理段位测评报告_' + safeName(jobLabel(state.result.info)) + '_' + dateStamp() + '.png';
        // 微信 / iOS Safari 对 <a download> 支持差，直接展示预览 + 长按保存；否则直接下载
        if (isWeChat() || isIOS()) {
            showPreviewModal(dataUrl, filename);
            toast('图片已生成，请长按图片保存');
        } else {
            const downloaded = tryDownload(dataUrl, filename);
            if (downloaded) toast('报告图片已保存');
            else showPreviewModal(dataUrl, filename);
        }
    }

    function isWeChat() { try { return /MicroMessenger/i.test(navigator.userAgent || ''); } catch (e) { return false; } }
    function isIOS() { try { return /iPhone|iPad|iPod/i.test(navigator.userAgent || ''); } catch (e) { return false; } }

    function tryDownload(dataUrl, filename) {
        try {
            const a = document.createElement('a');
            a.download = filename;
            a.href = dataUrl;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            return true;
        } catch (e) {
            return false;
        }
    }

    function segmentExport(canvas) {
        const segH = 12000;
        const count = Math.ceil(canvas.height / segH);
        const parts = [];
        for (let i = 0; i < count; i++) {
            const c = document.createElement('canvas');
            c.width = canvas.width;
            c.height = Math.min(segH, canvas.height - i * segH);
            const ctx = c.getContext('2d');
            ctx.fillStyle = '#F6F7FB'; ctx.fillRect(0, 0, c.width, c.height);
            ctx.drawImage(canvas, 0, i * segH, canvas.width, c.height, 0, 0, canvas.width, c.height);
            parts.push(c.toDataURL('image/png'));
        }
        toast('报告较长，已分为 ' + count + ' 张图片');
        showPreviewModal(parts, '项目管理段位测评报告_分段.png', true);
    }

    function showPreviewModal(dataUrl, filename, multi) {
        const modal = el('preview-modal');
        if (!modal) return;
        const img = el('preview-image');
        const list = el('preview-list');
        if (list) list.innerHTML = '';
        if (multi && Array.isArray(dataUrl)) {
            if (list) {
                dataUrl.forEach((u, i) => {
                    const a = document.createElement('a');
                    a.href = u; a.download = filename.replace('.png', '_' + (i + 1) + '.png');
                    a.textContent = '下载第 ' + (i + 1) + ' 段';
                    a.className = 'btn-secondary';
                    list.appendChild(a);
                });
            }
            if (img) { img.src = dataUrl[0]; img.alt = '报告第 1 段'; }
        } else {
            if (img) { img.src = dataUrl; img.alt = '报告长图'; }
            if (list) {
                const a = document.createElement('a');
                a.href = dataUrl; a.download = filename; a.textContent = '下载图片'; a.className = 'btn-primary';
                list.appendChild(a);
            }
        }
        modal.classList.remove('hidden');
    }
    function safeName(s) { return String(s || '报告').replace(/[\\/:*?"<>|\s]/g, '').slice(0, 12) || '报告'; }
    function dateStamp() { const d = new Date(); const p = n => String(n).padStart(2, '0'); return d.getFullYear() + '' + p(d.getMonth() + 1) + '' + p(d.getDate()); }

    function initModals() {
        const close = el('preview-close');
        if (close) close.onclick = () => el('preview-modal').classList.add('hidden');
        const modal = el('preview-modal');
        if (modal) modal.querySelectorAll('[data-close]').forEach(n => n.addEventListener('click', () => modal.classList.add('hidden')));
    }

    /* ---------- 测试钩子（纯函数，供自动化测试复用） ---------- */
    V.buildQuestionSet = buildQuestionSet;
    V.computeMaxScores = computeMaxScores;
    V.calculateResult = calculateResult;
    V.computeOverall = computeOverall;
    V.computeLevelTotal = computeLevelTotal;
    V.computeRank = computeRank;
    V.pickPaths = pickPaths;
    V.pathAffinity = pathAffinity;
    V.__setInfo = function (info) { state.info = Object.assign({ job: null, industry: null, years: null, jobOther: '', industryOther: '' }, info); };
    V.__setSource = function (s) { state.source = s; };
    V.__setAnswers = function (a) { state.answers = a || {}; };
    V.__setResult = function (r) { state.result = r || null; };
    V.__metaLabel = metaLabel;
    V.__jobLabel = jobLabel;
    V.__industryLabel = industryLabel;
    V.__buildSummary = buildSummary;
    V.__buildAI = buildAI;
    V.__buildStage = buildStage;
    V.__buildPaths = buildPaths;
    V.__buildGrowthPack = buildGrowthPack;
    V.__buildMaterials = buildGrowthPack; // 兼容旧测试钩子
    V.__buildDirectionNote = buildDirectionNote;
    V.__buildHeroDirection = buildHeroDirection;
    V.__buildAdvice = buildAdvice;
    V.__buildActionCard = buildActionCard;
    V.__matchKnowledge = matchKnowledge;
    V.__buildIndustryInsight = buildIndustryInsight;
    V.__citeText = citeText;
    V.__personalFinding = personalFinding;

    /* ---------- 初始化 ---------- */
    document.addEventListener('DOMContentLoaded', () => {
        state.source = detectSource();
        initHome();
        initModals();
        el('btn-prev').addEventListener('click', () => { if (state.index > 0) { state.index--; renderQuestion(); } });
        const cached = loadResult();
        const prog = loadProgress();
        const hasProgress = prog && prog.answers && Object.keys(prog.answers).length > 0;
        if (cached && cached.normalized && cached.primary && !hasProgress) {
            state.result = cached; state.info = cached.info || {}; state.answers = cached.answers || {}; state.questions = buildQuestionSet(state.info);
            showPage('report'); renderReport(cached);
        }
    });
})();
