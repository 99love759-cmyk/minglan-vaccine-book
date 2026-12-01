(() => {
  'use strict';

  const STORAGE_KEY = 'baby-vaccine-book-v2';
  const LEGACY_STORAGE_KEY = 'baby-vaccine-book-v1';
  const CLOUD_STORAGE_KEY = 'baby-vaccine-cloud-v1';
  const APP_VERSION = '22';
  const APPEARANCE_STORAGE_KEY = 'baby-vaccine-appearance-v1';
  const CLOUD_OUTBOX_STORAGE_KEY = 'baby-vaccine-cloud-outbox-v1';
  const CATEGORY_LABEL = { free: '免费', paid: '自费', covered: '已覆盖', included: '联合方案', skipped: '已跳过' };
  const SCHEDULE = [
    ['bcg-1','free','卡介苗','第1针','出生时',0,['卡介','bcg']],
    ['hep-b-1','free','乙肝疫苗','第1针','出生时',0,['乙肝','乙肝疫苗']],
    ['hep-b-2','free','乙肝疫苗','第2针','1月龄',1,['乙肝','乙肝疫苗']],
    ['polio-1','free','脊灰疫苗','第1针','2月龄',2,['脊灰','脊髓灰质炎','小儿麻痹','ipv']],
    ['hib-1','free','Hib疫苗','第1针','2月龄',2,['hib','b型流感嗜血杆菌']],
    ['polio-2','free','脊灰疫苗','第2针','3月龄',3,['脊灰','脊髓灰质炎','小儿麻痹','ipv']],
    ['hib-2','free','Hib疫苗','第2针','3月龄',3,['hib','b型流感嗜血杆菌']],
    ['polio-3','free','脊灰疫苗','第3针','4月龄',4,['脊灰','脊髓灰质炎','小儿麻痹','opv']],
    ['hib-3','free','Hib疫苗','第3针','4月龄',4,['hib','b型流感嗜血杆菌']],
    ['dtap-1','free','百白破疫苗','第1针','3月龄',3,['百白破','dtap']],
    ['dtap-2','free','百白破疫苗','第2针','4月龄',4,['百白破','dtap']],
    ['dtap-3','free','百白破疫苗','第3针','5月龄',5,['百白破','dtap']],
    ['men-a-1','free','A群流脑多糖疫苗','第1针','6月龄',6,['a群流脑','a群','流脑']],
    ['hep-b-3','free','乙肝疫苗','第3针','6月龄',6,['乙肝','乙肝疫苗']],
    ['mmr-1','free','麻腮风疫苗','第1针','8月龄',8,['麻腮风','mmr','麻风']],
    ['je-1','free','乙脑减毒活疫苗','第1针','8月龄',8,['乙脑','乙型脑炎']],
    ['men-a-2','free','A群流脑多糖疫苗','第2针','9月龄',9,['a群流脑','a群','流脑']],
    ['dtap-4','free','百白破疫苗','第4针','18月龄',18,['百白破','dtap']],
    ['hib-4','free','Hib疫苗','第4针','18月龄',18,['hib','b型流感嗜血杆菌']],
    ['mmr-2','free','麻腮风疫苗','第2针','18月龄',18,['麻腮风','mmr']],
    ['hep-a-1','free','甲肝减毒活疫苗','第1针','18月龄',18,['甲肝','甲型肝炎']],
    ['je-2','free','乙脑减毒活疫苗','第2针','2周岁',24,['乙脑','乙型脑炎']],
    ['polio-4','free','脊灰疫苗','第4针','4周岁',48,['脊灰','脊髓灰质炎','小儿麻痹']],
    ['men-ac-1','free','A+C群流脑多糖疫苗','第1针','3周岁',36,['ac流脑','a+c','流脑']],
    ['men-ac-2','free','A+C群流脑多糖疫苗','第2针','6周岁',72,['ac流脑','a+c','流脑']],
    ['dt-1','free','白破疫苗','第1针','6周岁',72,['白破','dt']],
    ['five-1','paid','五联疫苗','第1针','2月龄',2,['五联','五价联合','dtap-ipv-hib']],
    ['five-2','paid','五联疫苗','第2针','3月龄',3,['五联','五价联合','dtap-ipv-hib']],
    ['five-3','paid','五联疫苗','第3针','4月龄',4,['五联','五价联合','dtap-ipv-hib']],
    ['five-4','paid','五联疫苗','第4针','18月龄',18,['五联','五价联合','dtap-ipv-hib']],
    ['four-1','paid','四联疫苗','第1针','2月龄',2,['四联','四价联合','dtap-ipv']],
    ['four-2','paid','四联疫苗','第2针','3月龄',3,['四联','四价联合','dtap-ipv']],
    ['four-3','paid','四联疫苗','第3针','4月龄',4,['四联','四价联合','dtap-ipv']],
    ['four-4','paid','四联疫苗','第4针','18月龄',18,['四联','四价联合','dtap-ipv']],
    ['pcv13-1','paid','13价肺炎疫苗','第1针','2月龄',2,['13价','肺炎','pcv13']],
    ['pcv13-2','paid','13价肺炎疫苗','第2针','4月龄',4,['13价','肺炎','pcv13']],
    ['pcv13-3','paid','13价肺炎疫苗','第3针','6月龄',6,['13价','肺炎','pcv13']],
    ['pcv13-4','paid','13价肺炎疫苗','第4针','12-15月龄',13,['13价','肺炎','pcv13']],
    ['rota-1','paid','五价轮状病毒疫苗','第1针','2月龄',2,['轮状','轮状病毒','五价轮状']],
    ['rota-2','paid','五价轮状病毒疫苗','第2针','3月龄',3,['轮状','轮状病毒','五价轮状']],
    ['rota-3','paid','五价轮状病毒疫苗','第3针','4月龄',4,['轮状','轮状病毒','五价轮状']],
    ['ev71-1','paid','EV71手足口疫苗','第1针','6月龄',6,['手足口','ev71','肠道病毒']],
    ['ev71-2','paid','EV71手足口疫苗','第2针','7月龄',7,['手足口','ev71','肠道病毒']],
    ['varicella-1','paid','水痘疫苗','第1针','12月龄',12,['水痘']],
    ['varicella-2','paid','水痘疫苗','第2针','4周岁',48,['水痘']],
    ['flu-1','paid','流感疫苗','每年接种','6月龄起',6,['流感']],
    ['men-b-1','paid','B群流脑疫苗','第1针','6月龄',6,['b群流脑','b群','menb']]
  ].map(([id, category, name, dose, age, month, aliases], order) => ({ id, category, name, dose, age, month, aliases, order }));

  const VACCINE_PURPOSES = {
    '卡介苗': '结核病', '乙肝疫苗': '乙型肝炎', '脊灰疫苗': '脊髓灰质炎', 'Hib疫苗': 'Hib 侵袭性感染',
    '百白破疫苗': '百日咳、白喉、破伤风', 'A群流脑多糖疫苗': 'A 群流脑', 'A+C群流脑多糖疫苗': 'A、C 群流脑',
    '麻腮风疫苗': '麻疹、腮腺炎、风疹', '乙脑减毒活疫苗': '乙型脑炎', '甲肝减毒活疫苗': '甲型肝炎',
    '白破疫苗': '白喉、破伤风', '五联疫苗': '百日咳、脊灰等 5 类疾病', '四联疫苗': '百日咳、Hib 等 4 类疾病',
    '13价肺炎疫苗': '肺炎球菌侵袭性疾病', '五价轮状病毒疫苗': '轮状病毒胃肠炎', 'EV71手足口疫苗': 'EV71 相关手足口病',
    '水痘疫苗': '水痘', '流感疫苗': '季节性流感', 'B群流脑疫苗': 'B 群流脑'
  };

  // Coverage is a schedule aid, not a clinical order. Confirm the product actually used with the vaccination clinic.
  const COVERAGE_RULES = {
    'five-1': ['dtap-1', 'polio-1', 'hib-1'], 'five-2': ['dtap-2', 'polio-2', 'hib-2'],
    'five-3': ['dtap-3', 'polio-3', 'hib-3'], 'five-4': ['dtap-4', 'hib-4'],
    'four-1': ['dtap-1', 'hib-1'], 'four-2': ['dtap-2', 'hib-2'],
    'four-3': ['dtap-3', 'hib-3'], 'four-4': ['dtap-4', 'hib-4']
  };
  // Four- and five-component vaccines are alternative courses, not extra courses to stack.
  const COMBINATION_ALTERNATIVES = {
    'five-1': ['four-1', 'four-2', 'four-3', 'four-4'],
    'five-2': ['four-1', 'four-2', 'four-3', 'four-4'],
    'five-3': ['four-1', 'four-2', 'four-3', 'four-4'],
    'five-4': ['four-1', 'four-2', 'four-3', 'four-4'],
    'four-1': ['five-1', 'five-2', 'five-3', 'five-4'],
    'four-2': ['five-1', 'five-2', 'five-3', 'five-4'],
    'four-3': ['five-1', 'five-2', 'five-3', 'five-4'],
    'four-4': ['five-1', 'five-2', 'five-3', 'five-4']
  };
  // Once a family chooses a combination-vaccine course, its future component doses stay out of reminders.
  // They are not counted as completed until the corresponding combination dose is actually recorded.
  const COMBINATION_COURSES = [
    { name: '五联疫苗', ids: ['five-1', 'five-2', 'five-3', 'five-4'], includes: {
      'dtap-1': 'five-1', 'polio-1': 'five-1', 'hib-1': 'five-1',
      'dtap-2': 'five-2', 'polio-2': 'five-2', 'hib-2': 'five-2',
      'dtap-3': 'five-3', 'polio-3': 'five-3', 'hib-3': 'five-3',
      'dtap-4': 'five-4', 'hib-4': 'five-4'
    } },
    { name: '四联疫苗', ids: ['four-1', 'four-2', 'four-3', 'four-4'], includes: {
      'dtap-1': 'four-1', 'hib-1': 'four-1', 'dtap-2': 'four-2', 'hib-2': 'four-2',
      'dtap-3': 'four-3', 'hib-3': 'four-3', 'dtap-4': 'four-4', 'hib-4': 'four-4'
    } }
  ];
  // Production builds start empty. Existing devices retain their local cache, and family members load records from Supabase after joining.
  const INITIAL_RECORDS = [];

  const $ = selector => document.querySelector(selector);
  const els = {
    babyName: $('#babyName'), babyAge: $('#babyAge'), progressValue: $('#progressValue'),
    progressRing: $('#progressRing'), progressBar: $('#progressBar'), progressLabel: $('#progressLabel'), appVersion: $('#appVersion'),
    syncBadge: $('#syncBadge'), nextCard: $('#nextCard'), saveFeedback: $('#saveFeedback'),
    naturalInput: $('#naturalInput'), recordForm: $('#recordForm'), recognition: $('#recognition'),
    scheduleList: $('#scheduleList'), vaccineTemplate: $('#vaccineTemplate'), settingsDialog: $('#settingsDialog'),
    nameInput: $('#nameInput'), birthInput: $('#birthInput'), cloudSummary: $('#cloudSummary'),
    cloudDialog: $('#cloudDialog'), cloudForm: $('#cloudForm'), supabaseUrl: $('#supabaseUrl'),
    supabaseKey: $('#supabaseKey'), familyCode: $('#familyCode'), cloudFeedback: $('#cloudFeedback'),
    doseDialog: $('#doseDialog'), doseDialogTitle: $('#doseDialogTitle'), doseDate: $('#doseDate'),
    historyDialog: $('#historyDialog'), historyList: $('#historyList'),
    reminderDialog: $('#reminderDialog'), reminderList: $('#reminderList'), reminderSummary: $('#reminderSummary')
  };
  let filters = { category: 'all', status: 'due' };
  let pendingRecognition = null;
  let activeDose = null;
  let appearance = loadAppearance();
  let state = loadState();
  let cloudOutbox = loadCloudOutbox();
  let feedbackTimer = null;
  let cloudRetryTimer = null;
  const cloud = { client: null, config: loadCloudConfig(), channel: null, syncing: false, flushing: false, status: 'local' };

  function defaultState() { return { profile: { name: '洺岚', birthDate: '' }, records: INITIAL_RECORDS, preferredNextId: null }; }
  function normalizedState(raw) {
    const profile = raw && raw.profile ? raw.profile : {};
    const records = raw && Array.isArray(raw.records) ? raw.records : [];
    return { profile: { name: profile.name || '洺岚', birthDate: profile.birthDate || '' }, records: records.filter(record => SCHEDULE.some(vaccine => vaccine.id === record.vaccineId) && /^\d{4}-\d{2}-\d{2}$/.test(record.date)).map(record => ({ ...record, status: record.status === 'skipped' ? 'skipped' : 'done', note: record.note || '' })), preferredNextId: SCHEDULE.some(vaccine => vaccine.id === raw?.preferredNextId) ? raw.preferredNextId : null };
  }
  function loadState() {
    try {
      const current = localStorage.getItem(STORAGE_KEY);
      const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (current || legacy) {
        const migrated = normalizedState(JSON.parse(current || legacy));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
        return migrated;
      }
    } catch (_) { /* initialize below */ }
    const initial = defaultState(); localStorage.setItem(STORAGE_KEY, JSON.stringify(initial)); return initial;
  }
  function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  function loadCloudConfig() {
    try { return JSON.parse(localStorage.getItem(CLOUD_STORAGE_KEY)) || {}; } catch (_) { return {}; }
  }
  function saveCloudConfig() { localStorage.setItem(CLOUD_STORAGE_KEY, JSON.stringify(cloud.config)); }
  function loadCloudOutbox() {
    try {
      const raw = JSON.parse(localStorage.getItem(CLOUD_OUTBOX_STORAGE_KEY)) || {};
      const valid = ids => Array.isArray(ids) ? [...new Set(ids.filter(id => vaccineFor(id)))] : [];
      return { upserts: valid(raw.upserts), deletions: valid(raw.deletions) };
    } catch (_) { return { upserts: [], deletions: [] }; }
  }
  function saveCloudOutbox() { localStorage.setItem(CLOUD_OUTBOX_STORAGE_KEY, JSON.stringify(cloudOutbox)); }
  function markRecordForUpload(vaccineId) {
    cloudOutbox.deletions = cloudOutbox.deletions.filter(id => id !== vaccineId);
    if (!cloudOutbox.upserts.includes(vaccineId)) cloudOutbox.upserts.push(vaccineId);
    saveCloudOutbox();
  }
  function markRecordForDeletion(vaccineId) {
    cloudOutbox.upserts = cloudOutbox.upserts.filter(id => id !== vaccineId);
    if (!cloudOutbox.deletions.includes(vaccineId)) cloudOutbox.deletions.push(vaccineId);
    saveCloudOutbox();
  }
  function clearOutboxItem(vaccineId, kind) {
    cloudOutbox[kind] = cloudOutbox[kind].filter(id => id !== vaccineId);
    saveCloudOutbox();
  }
  function loadAppearance() { const saved = localStorage.getItem(APPEARANCE_STORAGE_KEY); return ['system', 'light', 'dark'].includes(saved) ? saved : 'system'; }
  function appliedTheme() { return appearance === 'system' ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : appearance; }
  function renderAppearancePicker() { document.querySelectorAll('[data-appearance]').forEach(button => button.classList.toggle('active', button.dataset.appearance === appearance)); }
  function applyAppearance() { const theme = appliedTheme(); document.documentElement.dataset.theme = theme; const color = $('#themeColor'); if (color) color.content = theme === 'dark' ? '#1d2526' : '#f05c74'; renderAppearancePicker(); }
  function setAppearance(value) { appearance = value; localStorage.setItem(APPEARANCE_STORAGE_KEY, value); applyAppearance(); }
  function recordFor(id) { return state.records.find(record => record.vaccineId === id); }
  function doneRecordFor(id) { const record = recordFor(id); return record && record.status === 'done' ? record : null; }
  function vaccineFor(id) { return SCHEDULE.find(vaccine => vaccine.id === id); }
  function byRecommendedAge(a, b) { return a.month - b.month || a.order - b.order; }
  function dateToLocal(date) { return new Date(`${date}T12:00:00`).toLocaleDateString('zh-CN', { year: 'numeric', month: 'numeric', day: 'numeric' }); }
  function isoToday() { return new Date().toISOString().slice(0, 10); }
  function ageParts() {
    if (!state.profile.birthDate) return null;
    const birth = new Date(`${state.profile.birthDate}T12:00:00`); const now = new Date(); now.setHours(12, 0, 0, 0);
    let months = (now.getFullYear() - birth.getFullYear()) * 12 + now.getMonth() - birth.getMonth();
    const anniversaryFor = count => { const date = new Date(birth); const day = date.getDate(); date.setDate(1); date.setMonth(date.getMonth() + count); date.setDate(Math.min(day, new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate())); return date; };
    if (anniversaryFor(months) > now) months--;
    months = Math.max(0, months); const anniversary = anniversaryFor(months);
    return { months, days: Math.max(0, Math.floor((now - anniversary) / 86400000)) };
  }
  function monthsOld() { return ageParts()?.months ?? null; }
  function displayAge() {
    const age = ageParts(); if (!age) return '设置出生日期后查看接种进度';
    const years = Math.floor(age.months / 12); const rest = age.months % 12; const months = years ? `${years}岁${rest ? `${rest}个月` : ''}` : `${rest}个月`;
    return `${months}${age.days ? `${age.days}天` : ''}`;
  }
  function coverageFor(vaccine) {
    const rules = vaccine.category === 'free' ? COVERAGE_RULES : COMBINATION_ALTERNATIVES;
    const sourceId = Object.keys(rules).find(id => rules[id].includes(vaccine.id) && doneRecordFor(id));
    return sourceId ? vaccineFor(sourceId) : null;
  }
  function courseFor(vaccine) {
    const course = COMBINATION_COURSES.find(item => item.includes[vaccine.id] && item.ids.some(id => doneRecordFor(id)));
    if (!course || coverageFor(vaccine) || doneRecordFor(vaccine.id)) return null;
    const dose = vaccineFor(course.includes[vaccine.id]);
    return { name: course.name, dose };
  }
  function vaccineStatus(vaccine) {
    if (doneRecordFor(vaccine.id)) return 'done';
    if (coverageFor(vaccine)) return 'covered';
    if (recordFor(vaccine.id)?.status === 'skipped') return 'skipped';
    if (courseFor(vaccine)) return 'included';
    const age = monthsOld(); return age !== null && age >= vaccine.month ? 'due' : 'pending';
  }
  function statusText(status) { return ({ done: '已接种', covered: '已覆盖', included: '联合方案', skipped: '已跳过', due: '待接种', pending: '待接种' })[status]; }
  function visibleCategory(vaccine, status) {
    if (filters.category === 'all') return true;
    if (filters.category === 'covered') return ['covered', 'included'].includes(status);
    return vaccine.category === filters.category;
  }

  function renderCloudState() {
    const connected = cloud.status === 'connected';
    els.syncBadge.textContent = connected ? '已云端同步' : cloud.status === 'error' ? '同步失败' : '仅存本机';
    els.syncBadge.classList.toggle('cloud-live', connected);
    els.cloudSummary.classList.toggle('connected', connected);
    els.cloudSummary.innerHTML = connected
      ? '<strong>云端同步已连接</strong><span>家庭成员的修改会实时同步到这台设备。</span>'
      : '<strong>云端同步未连接</strong><span>可让家人通过家庭邀请码共同查看与记录。</span>';
  }
  function renderHeader() {
    const effective = SCHEDULE.filter(vaccine => ['done', 'covered'].includes(vaccineStatus(vaccine))).length;
    const total = SCHEDULE.length; const percent = total ? Math.round(effective / total * 100) : 0;
    els.babyName.textContent = `${state.profile.name || '洺岚'}的疫苗本`;
    els.babyAge.textContent = displayAge(); els.progressValue.textContent = `${percent}%`;
    els.progressRing.style.setProperty('--progress', `${percent}%`); els.progressBar.style.width = `${percent}%`;
    els.progressLabel.textContent = `${effective} / ${total} 针已完成或覆盖`;
    if (els.appVersion) els.appVersion.textContent = `v${APP_VERSION}`;
  }
  function reminderCandidates() { return SCHEDULE.filter(vaccine => !['done', 'covered', 'included', 'skipped'].includes(vaccineStatus(vaccine))).sort(byRecommendedAge); }
  function renderNext() {
    const candidates = reminderCandidates(); const age = monthsOld(); const next = candidates[0];
    const overdue = age === null ? [] : candidates.filter(vaccine => vaccine.month <= age);
    if (!next) { els.nextCard.className = 'next-card empty'; els.nextCard.innerHTML = '<h3>计划内疫苗已全部记录</h3><p>后续可在这里继续登记流感等年度疫苗。</p>'; return; }
    const preferred = candidates.find(vaccine => vaccine.id === state.preferredNextId);
    const shown = preferred || overdue[0] || next;
    const prompt = preferred ? (overdue.length ? `已设为重点展示；另有 ${overdue.length} 针到期或逾期。` : '已设为重点展示。') : overdue.length ? `已有 ${overdue.length} 针到期或逾期，建议咨询接种门诊。` : `建议在 ${shown.age} 前后安排接种。`;
    const purpose = VACCINE_PURPOSES[shown.name] || '相关传染病';
    els.nextCard.className = 'next-card';
    els.nextCard.innerHTML = `<div class="next-card-title"><h3>${shown.name} ${shown.dose}</h3><span class="purpose-badge"><small>主要预防</small><strong>${purpose}</strong></span></div><p>${prompt}</p><button class="next-details-button" id="showReminderOptions" type="button">${overdue.length ? `查看 ${overdue.length} 针待接种项目` : '选择首页展示疫苗'}</button><span class="next-tag">${CATEGORY_LABEL[shown.category]} · ${shown.age}</span>`;
    $('#showReminderOptions').addEventListener('click', openReminderDialog);
  }
  function renderReminderOptions() {
    const candidates = reminderCandidates(); const age = monthsOld(); const overdue = age === null ? [] : candidates.filter(vaccine => vaccine.month <= age);
    const listed = overdue.length ? overdue : candidates;
    els.reminderSummary.textContent = overdue.length ? `以下 ${overdue.length} 针已到期或逾期` : '暂无到期项目，可选择一针作为首页展示';
    els.reminderList.replaceChildren();
    listed.forEach(vaccine => {
      const selected = vaccine.id === state.preferredNextId; const status = vaccineStatus(vaccine);
      const row = document.createElement('article'); row.className = `reminder-option${selected ? ' selected' : ''}`;
      row.innerHTML = `<div><h3>${vaccine.name} ${vaccine.dose}</h3><p>${statusText(status)} · 建议 ${vaccine.age}</p></div><button class="${selected ? 'selected-reminder-button' : 'select-reminder-button'}" type="button" data-reminder-id="${vaccine.id}">${selected ? '正在展示' : '设为展示'}</button>`;
      els.reminderList.append(row);
    });
  }
  function openReminderDialog() { renderReminderOptions(); els.reminderDialog.showModal(); }
  function renderSchedule() {
    const list = SCHEDULE.filter(vaccine => {
      const status = vaccineStatus(vaccine);
      const matchesStatus = filters.status === 'all' || filters.status === status
        || (filters.status === 'due' && status === 'pending')
        || (filters.status === 'covered' && status === 'included');
      return matchesStatus && visibleCategory(vaccine, status);
    }).sort(byRecommendedAge);
    els.scheduleList.replaceChildren();
    if (!list.length) {
      els.scheduleList.innerHTML = '<li class="empty-list">没有符合当前筛选条件的疫苗。</li>';
      return;
    }

    const stages = new Map();
    list.forEach(vaccine => {
      const ageLabel = vaccine.age.replace(/起$/, '');
      if (!stages.has(ageLabel)) {
        const stage = document.createElement('li');
        stage.className = 'timeline-stage';
        const heading = document.createElement('h3');
        heading.className = 'timeline-age';
        heading.textContent = ageLabel;
        const card = document.createElement('div');
        card.className = 'schedule-list timeline-card';
        stage.append(heading, card);
        els.scheduleList.append(stage);
        stages.set(ageLabel, card);
      }

      const fragment = els.vaccineTemplate.content.cloneNode(true); const item = fragment.querySelector('.vaccine-item');
      const status = vaccineStatus(vaccine); const record = recordFor(vaccine.id); const coverage = coverageFor(vaccine); const course = courseFor(vaccine);
      item.classList.add(status); item.dataset.id = vaccine.id; item.querySelector('h4').textContent = vaccine.name;
      const badge = item.querySelector('.kind-badge'); badge.textContent = ['covered', 'included', 'skipped'].includes(status) ? CATEGORY_LABEL[status] : CATEGORY_LABEL[vaccine.category]; badge.classList.add(['covered', 'included', 'skipped'].includes(status) ? status : vaccine.category);
      const ageDetail = vaccine.age === ageLabel ? '' : ` · 建议 ${vaccine.age}`;
      item.querySelector('.vaccine-meta').textContent = status === 'covered' ? `${vaccine.dose} · 已通过【${coverage.name} ${coverage.dose}】覆盖，无需接种` : status === 'included' ? `${vaccine.dose} · 已纳入【${course.name} ${course.dose.dose}】接种方案` : `${vaccine.dose}${ageDetail} · ${statusText(status)}`;
      item.querySelector('.vaccine-purpose').textContent = `预防：${VACCINE_PURPOSES[vaccine.name] || '相关传染病'}`;
      item.querySelector('.vaccine-date').textContent = status === 'included' ? `将在 ${course.name} ${course.dose.dose} 时完成` : status === 'skipped' ? '已跳过，不再提醒' : doneRecordFor(vaccine.id) ? `接种于 ${dateToLocal(record.date)}` : coverage ? `覆盖来源：${coverage.name} ${coverage.dose}` : '';
      const toggle = item.querySelector('.status-toggle'); const more = item.querySelector('.more-button');
      if (['covered', 'included'].includes(status)) { toggle.disabled = true; toggle.setAttribute('aria-label', status === 'covered' ? `已由${coverage.name}覆盖，无需接种` : `已纳入${course.name}方案，无需单独接种`); more.disabled = true; }
      else { toggle.setAttribute('aria-label', doneRecordFor(vaccine.id) ? `取消 ${vaccine.name}${vaccine.dose} 的已接种记录` : `登记 ${vaccine.name}${vaccine.dose}`); toggle.setAttribute('title', doneRecordFor(vaccine.id) ? '取消已接种记录' : '标记为已接种'); toggle.addEventListener('click', () => toggleRecord(vaccine)); more.setAttribute('aria-label', `管理 ${vaccine.name}${vaccine.dose} 的状态`); more.setAttribute('title', '管理状态'); more.addEventListener('click', () => openDoseDialog(vaccine)); }
      stages.get(ageLabel).append(fragment);
    });
  }
  function render() { renderCloudState(); renderHeader(); renderNext(); renderSchedule(); }
  function showSaveFeedback(message) {
    if (!els.saveFeedback) return;
    els.saveFeedback.textContent = message; els.saveFeedback.classList.remove('hidden');
    window.clearTimeout(feedbackTimer); feedbackTimer = window.setTimeout(() => els.saveFeedback.classList.add('hidden'), 6000);
  }

  function setRecord(vaccineId, date, source = 'manual', note = '') {
    const existing = recordFor(vaccineId);
    if (existing) Object.assign(existing, { date, status: 'done', source, note: note || existing.note || '' }); else state.records.push({ vaccineId, date, status: 'done', source, note });
    markRecordForUpload(vaccineId); saveState(); render();
    const vaccine = vaccineFor(vaccineId); showSaveFeedback(`已记录 ${vaccine.name} ${vaccine.dose}，已从待接种中移出。`); void flushCloudOutbox();
  }
  function setSkipped(vaccineId) {
    const existing = recordFor(vaccineId);
    if (existing) Object.assign(existing, { date: isoToday(), status: 'skipped', source: 'manual' }); else state.records.push({ vaccineId, date: isoToday(), status: 'skipped', source: 'manual', note: '' });
    markRecordForUpload(vaccineId); saveState(); render(); void flushCloudOutbox();
  }
  function removeRecord(vaccineId) { state.records = state.records.filter(record => record.vaccineId !== vaccineId); markRecordForDeletion(vaccineId); saveState(); render(); void flushCloudOutbox(); }
  function toggleRecord(vaccine) {
    const existing = doneRecordFor(vaccine.id);
    if (existing) { if (window.confirm(`取消“${vaccine.name} ${vaccine.dose}”的接种记录？`)) removeRecord(vaccine.id); return; }
    const date = window.prompt(`登记 ${vaccine.name} ${vaccine.dose} 的接种日期`, isoToday());
    if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) setRecord(vaccine.id, date);
  }
  function openDoseDialog(vaccine) {
    activeDose = vaccine; const record = recordFor(vaccine.id); const done = doneRecordFor(vaccine.id);
    els.doseDialogTitle.textContent = `${vaccine.name} ${vaccine.dose}`;
    els.doseDate.value = done ? done.date : isoToday();
    $('#saveDone').textContent = record?.status === 'skipped' ? '改为已接种' : '保存为已接种';
    $('#saveSkipped').textContent = record?.status === 'skipped' ? '保持跳过' : '标记为跳过';
    $('#clearDoseStatus').disabled = !record;
    els.doseDialog.showModal();
  }

  function parseDate(text) {
    const now = new Date();
    if (/前天/.test(text)) { now.setDate(now.getDate() - 2); return now.toISOString().slice(0, 10); }
    if (/昨天/.test(text)) { now.setDate(now.getDate() - 1); return now.toISOString().slice(0, 10); }
    if (/今天|刚才|今日/.test(text)) return isoToday();
    const iso = text.match(/(20\d{2})[-/.年](\d{1,2})[-/.月](\d{1,2})日?/);
    if (iso) return `${iso[1]}-${String(iso[2]).padStart(2, '0')}-${String(iso[3]).padStart(2, '0')}`;
    const cn = text.match(/(\d{1,2})月(\d{1,2})日?/);
    if (cn) { let year = now.getFullYear(); const month = Number(cn[1]); const day = Number(cn[2]); if (month > now.getMonth() + 1 || (month === now.getMonth() + 1 && day > now.getDate() + 7)) year--; return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`; }
    return isoToday();
  }
  function parseRecognition(text) {
    const normalized = text.toLowerCase().replace(/\s/g, ''); const doseMatch = normalized.match(/第\s*([1-4一二三四])\s*(针|剂|次)?/);
    const doseNumber = doseMatch ? ({ 一: 1, 二: 2, 三: 3, 四: 4 }[doseMatch[1]] || Number(doseMatch[1])) : null;
    const candidates = SCHEDULE.filter(vaccine => vaccine.aliases.some(alias => normalized.includes(alias.toLowerCase())) || normalized.includes(vaccine.name.toLowerCase()));
    if (!candidates.length) return { error: '没有识别出疫苗名称。可尝试输入“乙脑、手足口、13价、五联、四联、轮状、乙肝”等名称。' };
    const sameDose = candidates.filter(vaccine => doseNumber ? vaccine.dose.includes(String(doseNumber)) : true); const pool = sameDose.length ? sameDose : candidates;
    return { vaccine: pool.find(vaccine => !doneRecordFor(vaccine.id)) || pool[pool.length - 1], date: parseDate(normalized) };
  }
  function showRecognition(result) {
    els.recognition.classList.remove('hidden');
    if (result.error) { els.recognition.innerHTML = `<strong>未能完成识别</strong><br>${result.error}`; return; }
    pendingRecognition = result;
    els.recognition.innerHTML = `<strong>识别完成</strong>：${result.vaccine.name} ${result.vaccine.dose}，${dateToLocal(result.date)}<div class="recognition-actions"><button class="mini-button" id="confirmRecognition">确认登记</button><button class="mini-button secondary" id="cancelRecognition">取消</button></div>`;
    $('#confirmRecognition').addEventListener('click', () => { setRecord(pendingRecognition.vaccine.id, pendingRecognition.date, 'natural-language'); els.naturalInput.value = ''; els.recognition.classList.add('hidden'); pendingRecognition = null; });
    $('#cancelRecognition').addEventListener('click', () => { els.recognition.classList.add('hidden'); pendingRecognition = null; });
  }

  function renderHistory() {
    const records = state.records.slice().sort((a, b) => b.date.localeCompare(a.date)); els.historyList.replaceChildren();
    if (!records.length) { els.historyList.innerHTML = '<p class="empty-list">尚未登记接种记录。</p>'; return; }
    records.forEach(record => { const vaccine = vaccineFor(record.vaccineId); if (!vaccine) return; const row = document.createElement('article'); row.className = 'history-row'; const skipped = record.status === 'skipped'; row.innerHTML = `<div><h3>${vaccine.name} ${vaccine.dose}</h3><p>${skipped ? '已跳过' : `${CATEGORY_LABEL[vaccine.category]}疫苗 · 建议 ${vaccine.age}`}${record.note ? ` · ${record.note}` : ''}</p></div><time>${skipped ? '已跳过' : dateToLocal(record.date)}</time>`; els.historyList.append(row); });
  }
  async function clearOfflineCache() {
    if (!window.confirm('将清除本网页的离线缓存并刷新，以加载最新版本。宝宝资料、接种记录和云端数据不会删除。是否继续？')) return;
    try {
      if ('serviceWorker' in navigator) { const registrations = await navigator.serviceWorker.getRegistrations(); await Promise.all(registrations.map(registration => registration.unregister())); }
      if ('caches' in window) { const names = await caches.keys(); await Promise.all(names.filter(name => name.startsWith('baby-vaccine-')).map(name => caches.delete(name))); }
      const refreshed = new URL(window.location.href); refreshed.searchParams.set('refresh', Date.now().toString()); window.location.replace(refreshed.toString());
    } catch (_) { window.alert('缓存清理未完成，请关闭本页面后重新打开。'); }
  }
  function exportData() { const blob = new Blob([JSON.stringify({ version: 2, exportedAt: new Date().toISOString(), ...state }, null, 2)], { type: 'application/json' }); const anchor = document.createElement('a'); anchor.href = URL.createObjectURL(blob); anchor.download = `洺岚的疫苗本备份-${isoToday()}.json`; anchor.click(); URL.revokeObjectURL(anchor.href); }
  function importData(file) {
    const reader = new FileReader(); reader.onload = () => { try { const imported = JSON.parse(reader.result); if (!imported.profile || !Array.isArray(imported.records)) throw new Error('format'); state = normalizedState(imported); saveState(); render(); void syncAllLocalToCloud(); els.settingsDialog.close(); window.alert('备份已导入到本机。'); } catch (_) { window.alert('无法读取该备份文件，请选择由本应用导出的 JSON 文件。'); } }; reader.readAsText(file);
  }

  function familyId() { return cloud.config.familyId; }
  function cloudReady() { return Boolean(cloud.client && familyId() && cloud.status === 'connected'); }
  function setCloudFeedback(message, error = false) { els.cloudFeedback.textContent = message; els.cloudFeedback.classList.toggle('error', error); }
  async function connectClient(url, key) {
    if (!window.supabase || !window.supabase.createClient) throw new Error('云端组件未加载，请检查网络后重试。');
    cloud.client = window.supabase.createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true } });
    const { data: sessionData, error: sessionError } = await cloud.client.auth.getSession(); if (sessionError) throw sessionError;
    if (!sessionData.session) { const { error } = await cloud.client.auth.signInAnonymously(); if (error) throw error; }
  }
  async function createOrJoinFamily(action) {
    const url = els.supabaseUrl.value.trim().replace(/\/$/, ''); const key = els.supabaseKey.value.trim(); const code = els.familyCode.value.trim();
    if (!/^https:\/\/.+\.supabase\.co$/.test(url) || !key || code.length < 8) { setCloudFeedback('请填写有效的项目 URL、Publishable/anon key 和至少 8 位的邀请码。', true); return; }
    setCloudFeedback('正在建立安全连接...');
    try {
      await connectClient(url, key);
      const args = action === 'create' ? { p_baby_name: state.profile.name || '洺岚', p_birth_date: state.profile.birthDate || null, p_invite_code: code } : { p_invite_code: code };
      const rpc = action === 'create' ? 'create_vaccine_family' : 'join_vaccine_family'; const { data, error } = await cloud.client.rpc(rpc, args); if (error) throw error;
      const family = Array.isArray(data) ? data[0] : data; if (!family || !family.family_id) throw new Error('数据库没有返回家庭信息。');
      cloud.config = { url, key, familyId: family.family_id }; saveCloudConfig(); cloud.status = 'connected';
      if (action === 'create') await syncAllLocalToCloud(); else await syncFromCloud();
      subscribeCloud(); render(); setCloudFeedback(action === 'create' ? '云端家庭已创建，现有记录已上传。' : '已加入家庭，记录已同步。');
      setTimeout(() => els.cloudDialog.close(), 700);
    } catch (error) { cloud.status = 'error'; render(); setCloudFeedback(`连接失败：${error.message || '请核对配置与数据库脚本。'}`, true); }
  }
  async function resumeCloud() {
    if (!cloud.config.url || !cloud.config.key || !cloud.config.familyId) { render(); return; }
    try { cloud.status = 'connecting'; render(); await connectClient(cloud.config.url, cloud.config.key); cloud.status = 'connected'; await syncFromCloud(); subscribeCloud(); await flushCloudOutbox(); } catch (_) { cloud.status = 'error'; }
    render();
  }
  async function syncFromCloud() {
    if (!cloud.client || !familyId()) return;
    const [profileResponse, recordResponse] = await Promise.all([
      cloud.client.from('baby_profiles').select('baby_name,birth_date').eq('family_id', familyId()).maybeSingle(),
      cloud.client.from('vaccination_records').select('vaccine_id,vaccinated_on,status,notes').eq('family_id', familyId())
    ]);
    if (profileResponse.error) throw profileResponse.error; if (recordResponse.error) throw recordResponse.error;
    if (profileResponse.data) state.profile = { name: profileResponse.data.baby_name || '洺岚', birthDate: profileResponse.data.birth_date || '' };
    const merged = new Map(recordResponse.data.filter(record => vaccineFor(record.vaccine_id)).map(record => [record.vaccine_id, ({ vaccineId: record.vaccine_id, date: record.vaccinated_on, status: record.status === 'skipped' ? 'skipped' : 'done', source: 'cloud', note: record.notes || '' })]));
    const localRecords = new Map(state.records.map(record => [record.vaccineId, record]));
    cloudOutbox.upserts.forEach(id => { const local = localRecords.get(id); if (local) merged.set(id, local); });
    cloudOutbox.deletions.forEach(id => merged.delete(id));
    state.records = [...merged.values()];
    saveState(); render();
  }
  async function syncProfileToCloud() {
    if (!cloudReady()) return;
    const { error } = await cloud.client.from('baby_profiles').upsert({ family_id: familyId(), baby_name: state.profile.name || '洺岚', birth_date: state.profile.birthDate || null }, { onConflict: 'family_id' }); if (error) markCloudError(error);
  }
  async function flushCloudOutbox() {
    if (!cloudReady() || cloud.flushing) return;
    cloud.flushing = true;
    try {
      for (const vaccineId of [...cloudOutbox.upserts]) {
        const record = recordFor(vaccineId); const vaccine = vaccineFor(vaccineId);
        if (!record || !vaccine) { markRecordForDeletion(vaccineId); continue; }
        const { error } = await cloud.client.from('vaccination_records').upsert({ family_id: familyId(), vaccine_id: vaccineId, vaccine_name: vaccine.name, dose: vaccine.dose, vaccinated_on: record.date, status: record.status, notes: record.note || '' }, { onConflict: 'family_id,vaccine_id' });
        if (error) throw error;
        clearOutboxItem(vaccineId, 'upserts');
      }
      for (const vaccineId of [...cloudOutbox.deletions]) {
        const { error } = await cloud.client.from('vaccination_records').delete().eq('family_id', familyId()).eq('vaccine_id', vaccineId);
        if (error) throw error;
        clearOutboxItem(vaccineId, 'deletions');
      }
    } catch (error) { markCloudError(error); } finally { cloud.flushing = false; }
  }
  async function syncAllLocalToCloud() {
    if (!cloudReady()) return;
    cloud.syncing = true;
    try {
      await syncProfileToCloud(); const rows = state.records.map(record => { const vaccine = vaccineFor(record.vaccineId); return { family_id: familyId(), vaccine_id: record.vaccineId, vaccine_name: vaccine.name, dose: vaccine.dose, vaccinated_on: record.date, status: record.status, notes: record.note || '' }; });
      if (rows.length) { const { error } = await cloud.client.from('vaccination_records').upsert(rows, { onConflict: 'family_id,vaccine_id' }); if (error) throw error; }
    } catch (error) { markCloudError(error); } finally { cloud.syncing = false; }
  }
  function retryCloudSync() {
    if (!cloud.client || !familyId() || !navigator.onLine) return;
    cloud.status = 'connected'; renderCloudState();
    void flushCloudOutbox();
  }
  function markCloudError(error) {
    console.warn('Cloud sync failed', error); cloud.status = 'error'; renderCloudState();
    window.clearTimeout(cloudRetryTimer);
    cloudRetryTimer = window.setTimeout(retryCloudSync, 8000);
  }
  function subscribeCloud() {
    if (!cloudReady()) return; if (cloud.channel) cloud.client.removeChannel(cloud.channel);
    cloud.channel = cloud.client.channel(`family-vaccine-${familyId()}`).on('postgres_changes', { event: '*', schema: 'public', table: 'vaccination_records', filter: `family_id=eq.${familyId()}` }, () => { if (!cloud.syncing) void syncFromCloud().catch(markCloudError); }).on('postgres_changes', { event: '*', schema: 'public', table: 'baby_profiles', filter: `family_id=eq.${familyId()}` }, () => { if (!cloud.syncing) void syncFromCloud().catch(markCloudError); }).subscribe();
  }
  async function disconnectAndClearLocal() {
    if (!window.confirm('这只会退出此设备并清除本机缓存，不会删除云端的家庭记录。以后可凭邀请码重新加入。是否继续？')) return;
    if (cloud.channel && cloud.client) await cloud.client.removeChannel(cloud.channel); if (cloud.client) await cloud.client.auth.signOut();
    cloud.client = null; cloud.channel = null; cloud.config = {}; cloud.status = 'local'; localStorage.removeItem(CLOUD_STORAGE_KEY); state = { profile: { name: '洺岚', birthDate: '' }, records: [], preferredNextId: null }; saveState(); render(); els.settingsDialog.close();
  }

  const categoryButtons = document.querySelectorAll('[data-category]');
  const statusButtons = document.querySelectorAll('#statusFilters [data-status]');

  function setScheduleFilters(category, status) {
    filters = { category, status };
    categoryButtons.forEach(button => {
      const selected = button.dataset.category === category;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-selected', String(selected));
    });
    statusButtons.forEach(button => {
      const selected = button.dataset.status === status;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    renderSchedule();
  }

  categoryButtons.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.category;
    let status = filters.status;
    if (category === 'covered') status = 'covered';
    else if (category === 'all' || filters.category === 'covered') status = 'due';
    setScheduleFilters(category, status);
  }));
  statusButtons.forEach(button => button.addEventListener('click', () => {
    const status = button.dataset.status;
    const category = filters.category === 'covered' && status !== 'covered' ? 'all' : filters.category;
    setScheduleFilters(category, status);
  }));
  els.recordForm.addEventListener('submit', event => { event.preventDefault(); const text = els.naturalInput.value.trim(); if (text) showRecognition(parseRecognition(text)); });
  $('#openSettings').addEventListener('click', () => { els.nameInput.value = state.profile.name; els.birthInput.value = state.profile.birthDate; renderCloudState(); renderAppearancePicker(); els.settingsDialog.showModal(); });
  els.settingsDialog.addEventListener('close', () => { if (els.settingsDialog.returnValue !== 'save') return; state.profile = { name: els.nameInput.value.trim() || '洺岚', birthDate: els.birthInput.value }; saveState(); render(); void syncProfileToCloud(); });
  $('#showHistory').addEventListener('click', () => { renderHistory(); els.historyDialog.showModal(); }); $('#closeHistory').addEventListener('click', () => els.historyDialog.close());
  $('#closeReminderDialog').addEventListener('click', () => els.reminderDialog.close());
  $('#resetPreferredNext').addEventListener('click', () => { state.preferredNextId = null; saveState(); render(); renderReminderOptions(); });
  els.reminderList.addEventListener('click', event => { const button = event.target.closest('[data-reminder-id]'); if (!button) return; state.preferredNextId = button.dataset.reminderId; saveState(); render(); renderReminderOptions(); });
  $('#closeDoseDialog').addEventListener('click', () => els.doseDialog.close());
  $('#saveDone').addEventListener('click', () => {
    if (!activeDose) return;
    const date = els.doseDate.value;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { window.alert('请选择有效接种日期。'); return; }
    setRecord(activeDose.id, date); els.doseDialog.close();
  });
  $('#saveSkipped').addEventListener('click', () => { if (activeDose) { setSkipped(activeDose.id); els.doseDialog.close(); } });
  $('#clearDoseStatus').addEventListener('click', () => { if (activeDose) { removeRecord(activeDose.id); els.doseDialog.close(); } });
  els.doseDialog.addEventListener('close', () => { activeDose = null; });
  $('#exportData').addEventListener('click', exportData); $('#importData').addEventListener('change', event => { if (event.target.files[0]) importData(event.target.files[0]); event.target.value = ''; });
  $('#resetData').addEventListener('click', () => void disconnectAndClearLocal()); $('#clearAppCache').addEventListener('click', () => void clearOfflineCache());
  document.querySelectorAll('[data-appearance]').forEach(button => button.addEventListener('click', () => setAppearance(button.dataset.appearance)));
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (appearance === 'system') applyAppearance(); });
  window.addEventListener('online', retryCloudSync);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) retryCloudSync(); });
  $('#openCloud').addEventListener('click', () => { els.supabaseUrl.value = cloud.config.url || ''; els.supabaseKey.value = cloud.config.key || ''; els.familyCode.value = ''; setCloudFeedback(''); els.cloudDialog.showModal(); });
  $('#closeCloud').addEventListener('click', () => els.cloudDialog.close());
  els.cloudForm.addEventListener('submit', event => { event.preventDefault(); const action = event.submitter && event.submitter.dataset.cloudAction; if (action) void createOrJoinFamily(action); });
  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register(`./sw.js?v=${APP_VERSION}`).then(registration => registration.update()));
  applyAppearance(); render(); void resumeCloud();
})();
