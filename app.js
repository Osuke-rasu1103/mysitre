/* ==========================================================================
   DERRY CHRONICLES — App Logic
   IT (2017/2019) inspired horror website
   ========================================================================== */

// ──────────────────────────────────────────────────────────────────────────────
// DATA
// ──────────────────────────────────────────────────────────────────────────────

const CASES = [
  { no:'001', name:'ジョージー・デンブロー',   age:6,  date:'1988-10-15', location:'ウィッチャム通り / 排水溝', status:'missing',  cycle:'1985' },
  { no:'002', name:'エドワード・ケース',        age:9,  date:'1988-11-03', location:'Neibolt Street 29番地',      status:'missing',  cycle:'1985' },
  { no:'003', name:'スタン・ウリス',            age:13, date:'1988-12-01', location:'デリー公共図書館',           status:'unknown',  cycle:'1985' },
  { no:'004', name:'パトリック・ホッカスタッター', age:12,date:'1988-09-20', location:'デリー下水処理施設',        status:'deceased', cycle:'1985' },
  { no:'005', name:'ベティ・リプソン',          age:8,  date:'1961-07-04', location:'不明 (デリー市内)',           status:'missing',  cycle:'1958' },
  { no:'006', name:'トミー・フィッシャー',      age:10, date:'1961-08-12', location:'鉄道ヤード付近',             status:'deceased', cycle:'1958' },
  { no:'007', name:'キャロリン・スター',        age:7,  date:'1961-09-29', location:'排水溝 / クローリー通り',    status:'missing',  cycle:'1958' },
  { no:'008', name:'ジョニー・グレイ',          age:11, date:'2016-04-03', location:'公園内 / 不明',              status:'missing',  cycle:'2016' },
  { no:'009', name:'サラ・ペリー',             age:9,  date:'2016-05-19', location:'Neibolt Street 周辺',        status:'missing',  cycle:'2016' },
  { no:'010', name:'アレックス・モス',          age:14, date:'2016-07-27', location:'デリー高校近く',             status:'unknown',  cycle:'2016' },
  { no:'011', name:'ミア・チェン',             age:8,  date:'2024-01-14', location:'排水溝付近',                 status:'missing',  cycle:'current'},
  { no:'012', name:'身元不明（男児）',          age:'?', date:'2024-03-02',location:'Neibolt 地下道',             status:'unknown',  cycle:'current'},
];

const EVIDENCE = [
  { icon:'🎈', title:'赤い風船(複数)', desc:'失踪事件現場付近で繰り返し発見される赤い風船。1961年以降の41件の事件で共通して目撃されている。製造元の特定は不可能。', meta:'物証 — 保管: デリー署' },
  { icon:'📍', title:'Neibolt Street 29番地の地下空間', desc:'地元の建設業者が発見した当該物件の地下構造は市の設計図には存在しない。深さ推定40m以上。調査隊は入口から50m地点で撤退。', meta:'現場記録 — 2023年' },
  { icon:'🗺', title:'デリー市の異常な地下構造', desc:'市当局が公開を拒否している下水道マップ。独自入手した部分図によれば、デリーの地下には公式記録の3倍以上の空間が存在する可能性がある。', meta:'機密文書 — 部分解除' },
  { icon:'📻', title:'デリー警察の無線記録 1988年', desc:'情報公開で入手した警察無線記録。"何かが子供を引きずり込んだ"という発言と、その後の不自然な沈黙が複数回確認される。', meta:'音声記録 — 原本保管中' },
  { icon:'📰', title:'デリー・デイリー 1958年 特集記事', desc:'「この町の子供はなぜ消えるのか」という地方紙の特集記事。掲載から3日後、記者のアルバート・グリースは行方不明になった。', meta:'紙面アーカイブ — 1958年' },
  { icon:'👁', title:'ペニーワイズの目撃報告書', desc:'1890年以降、"白い顔のピエロ"の目撃情報が累計247件。同一人物（存在）である可能性が高い。目撃者の多くは数年以内に死亡または行方不明。', meta:'証言データベース — 継続収集中' },
  { icon:'🧸', title:'発見された子供の遺留品リスト', desc:'排水溝・地下空間で発見された遺留品は靴、衣類、玩具、ランドセルなど計183点。すべて行方不明者と一致。', meta:'物証一覧 — デリー署管理' },
  { icon:'🔴', title:'27年周期の統計分析', desc:'デリー市の失踪件数を1890年から現在まで分析。明確な27年周期が存在することが統計的に証明されている(p<0.001)。次のピークは2043年。', meta:'統計分析 — R.デンブロー作成' },
];

const TESTIMONIES = [
  {
    name: 'ビル・デンブロー',
    label: 'IT事件経験者 / 作家',
    year: '1988年',
    avatar: '✍',
    quote: '「排水溝の中から声が聞こえた。弟ジョージーの声だ。でも、それはジョージーじゃなかった。」',
    text: '1988年の秋、デンブロー氏(当時13歳)は弟ジョージーを失った後、同様に失踪した友人たちを救うため、デリーの地下に潜った。現在は作家として活動しているが、デリーについて語ることを長年拒否してきた。2023年になって初めて、このインタビューに応じた。「あなたたちは信じないだろう。でも、あれは本物だった。姿を変える何かが、あの町の地下に今も住んでいる。」',
  },
  {
    name: 'ベン・ハンスコム',
    label: '建築家 / 事件経験者',
    year: '1988年',
    avatar: '📐',
    quote: '「図書館で調べた。デリー市の建造物として説明できない構造が地下に広がっている。あれは人間が作ったものじゃない。」',
    text: 'ハンスコム氏は建築家として、デリーの構造的異常について独自に調査を続けている。市当局への情報公開請求は計14回行い、すべて拒否または黒塗りで返却された。「恐怖が彼のエネルギー源だ。恐れれば恐れるほど、彼は強くなる。それがあいつの弱点でもある。」',
  },
  {
    name: 'マイク・ハンロン',
    label: '元図書館司書 / アーカイブ収集家',
    year: '継続調査中',
    avatar: '📚',
    quote: '「デリーに留まり続けたのは私だけだ。あの町は普通じゃない。住民もそれを知っている。ただ、忘れるんだ — 意図的に。」',
    text: 'デリー市立図書館に30年以上勤務したハンロン氏は、1890年以降の失踪事件をすべて記録したアーカイブを独自に構築した。「デリーの人々は事件が起きるたびに集団的に忘却する。それは偶然じゃない。何かが彼らの記憶に干渉している。」現在、ハンロン氏の居場所は不明。',
  },
  {
    name: 'リッチー・トジアー',
    label: 'コメディアン / 事件経験者',
    year: '1988年',
    avatar: '🎤',
    quote: '「笑ってたよ。ずっと笑ってた。それが一番怖かった。怪物は笑いながら殺すんだ。」',
    text: '現在は著名なコメディアンとして活動するトジアー氏だが、デリー時代のことを思い出すと手が震えると語った。「あいつは子供の恐れを食う。だから子供を狙う。大人はその存在を認識できないようになってる — あいつがそうプログラムしてるんだ。」',
  },
];

const ARTICLE_CONTENT = {
  1: {
    title: '1988年: 深夜の路地で目撃された「ピエロ」— 3人の子供が語る共通の証言',
    meta: '1988年10月23日 | 調査: R.デンブロー | カテゴリ: 事件報告',
    body: `
      <p>1988年10月、ウィッチャム通り周辺で3件の独立した目撃証言が報告された。証言者はいずれも10〜14歳の子供であり、それぞれが別々の時間帯・別々の場所で「白い顔のピエロ」を目撃したと主張している。</p>
      <div class="modal-quote">「白い顔で、赤い髪で、目が黄色く光っていた。排水溝の中にいたんだ。僕に風船をくれようとして — 『下に来いよ、楽しいよ』って言ってた」— 目撃者A(12歳)の供述</div>
      <p>3件の証言には驚くべき共通点がある。外見の描写(白い顔、赤い髪、黄色い目)、接触方法(子供に親しげに話しかける)、そして場所(排水溝や側溝の近く)がほぼ一致している。3人の子供が面識のない状態でこれだけ詳細が一致する確率は極めて低い。</p>
      <p>デリー警察は「子供の空想」として調査を打ち切った。しかし3件の目撃から2週間以内に、ウィッチャム通り周辺で2人の子供が行方不明になった。警察はその関連を否定している。</p>
      <p>本調査チームは、1958年・1961年・1985年・1988年の事件記録を照合した結果、同一の存在が繰り返し目撃されていることを確認した。</p>
      <div class="modal-warning">⚠ この記事を読んでいる間に、窓の外や画面の隅を確認してください。</div>
    `,
  },
  2: {
    title: 'デリー市下水道システムの「禁断区画」: 市当局が公開を拒否する地図',
    meta: '2024年3月15日 | 調査: 匿名 | カテゴリ: 下水道調査',
    body: `
      <p>2023年9月、本サイトはメイン州情報公開法に基づき、デリー市の完全な地下インフラマップの開示を求める請求を提出した。市当局の回答は「安全上の理由により開示不可」だった。</p>
      <p>しかし、独自の情報源から入手した部分的な地図によれば、デリー市の地下には公式記録に存在しない広大な空間が広がっている。推定面積は市街地面積の3倍以上に及ぶ。</p>
      <div class="modal-quote">「配管工として40年デリーで働いてきたが、あの地下には絶対に行かない。同僚が一人、2011年に地下作業中に行方不明になった。市はそれを隠蔽した」— 匿名の作業員</div>
      <p>2023年に実施された独自の現地調査では、Neibolt Street 29番地の地下に続く入口を発見した。調査隊は50m地点で「不明の音」と「極度の恐怖感」を理由に撤退している。持ち帰ったカメラの映像は「技術的なエラー」により消去されていた。</p>
    `,
  },
  3: {
    title: 'Neibolt Street 29番地: 70年間誰も住んでいない「呪われた廃屋」の真実',
    meta: '2024年8月02日 | 現地調査チーム | カテゴリ: 現場調査',
    body: `
      <p>メイン州デリー市Neibolt Street 29番地。外観は1920年代に建てられた典型的なニューイングランド様式の2階建て住宅だ。しかし、この建物は1958年以来、一度も人が住んでいない。</p>
      <p>不動産記録によれば、物件の所有者は「不明」とされており、固定資産税は何者かによって自動的に支払われ続けている。支払い元の口座は存在しない銀行の存在しない支店にリンクされている。</p>
      <div class="modal-quote">「あの家の前を通るたびに、窓から誰かに見られている気がした。でも誰もいないはずなのに」— 近隣住民(匿名)</div>
      <p>現地調査では、建物外部に近づいた際に強い「吐き気」「方向感覚の喪失」「恐怖感」を経験した。これは複数の調査員が独立して報告している。室内への侵入は試みていない。</p>
      <p>1958年以来、この物件の50m以内で行方不明になった子供は確認されているだけで23人。最も最近の事例は2024年1月、8歳の女児だ。</p>
    `,
  },
  4: {
    title: 'デリー・デイリー・ニュース 1958年: 失踪事件の27年周期',
    meta: 'アーカイブ: 1958年 | 再掲: 2024年',
    body: `
      <p>1958年、地元紙デリー・デイリー・ニュースの記者アルバート・グリースは、デリー市の失踪事件に統計的な周期があることに初めて気づいた。記事によれば、1904年、1931年、1958年に大規模な失踪事件が集中して発生していた。</p>
      <p>グリースは「これは偶然ではない。この町には何かが潜んでいる」と書いた。記事は掲載されたが、3日後にグリース本人が行方不明になった。</p>
      <div class="modal-quote">「デリーの子供たちは神隠しに遭う。それを不思議に思う大人がいない。それ自体が最も恐ろしいことだ」— アルバート・グリース, 1958年10月</div>
      <p>現代の統計分析によって、この周期はさらに確実性が高いことが証明されている。1904年・1931年・1958年・1985年・2012年がピーク年であり、次のサイクルは2039〜2043年と予測される。</p>
      <p>なお、グリースの遺体は発見されていない。</p>
    `,
  },
};

// ──────────────────────────────────────────────────────────────────────────────
// STATE
// ──────────────────────────────────────────────────────────────────────────────

let audioCtx = null;
let isActive = false;
let sightingCount = 0;
let visitSeconds = 0;
let horrorLevel = 0; // 0–100, increases with interactions
let scareTriggered = false;

// ──────────────────────────────────────────────────────────────────────────────
// DOM CACHE
// ──────────────────────────────────────────────────────────────────────────────

const audioGate   = document.getElementById('audio-gate');
const gateEnterBtn= document.getElementById('gate-enter-btn');
const mainSite    = document.getElementById('main-site');
const flashlight  = document.getElementById('flashlight');
const scareOverlay= document.getElementById('scare-overlay');
const toastContainer = document.getElementById('toast-container');

// ──────────────────────────────────────────────────────────────────────────────
// INIT: GATE
// ──────────────────────────────────────────────────────────────────────────────

gateEnterBtn.addEventListener('click', () => {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    audioGate.classList.add('fade-out');

    setTimeout(() => {
        audioGate.classList.add('hidden');
        document.body.classList.remove('pre-init');
        mainSite.classList.remove('hidden');
        flashlight.classList.add('active');
        isActive = true;

        // Populate dynamic content
        populateCasesTable(CASES);
        populateEvidence(EVIDENCE);
        populateTestimonies(TESTIMONIES);
        setCurrentDate();
        startVisitCounter();
        startSightingCounter();
        animateDaysCounter();
        startAmbientDrone();

        showToast('📡 接続されました — デリー・クロニクルズへようこそ');
        setTimeout(() => showToast('⚠ 現在、デリー市内で新たな失踪事件が進行中です'), 3000);
    }, 800);
});

// ──────────────────────────────────────────────────────────────────────────────
// NAVIGATION
// ──────────────────────────────────────────────────────────────────────────────

function showSection(sectionId) {
    document.querySelectorAll('.page-section').forEach(s => {
        s.classList.remove('active');
        s.classList.add('hidden');
    });
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

    const section = document.getElementById(`section-${sectionId}`);
    if (section) {
        section.classList.remove('hidden');
        section.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    document.querySelectorAll(`[data-section="${sectionId}"]`).forEach(l => l.classList.add('active'));
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const section = link.dataset.section;
        showSection(section);
        closeMobileNav();
    });
});

document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const href = link.getAttribute('href');
        const sectionId = href.replace('#section-', '');
        showSection(sectionId);
        closeMobileNav();
    });
});

// Hamburger
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileNav    = document.getElementById('mobile-nav');

hamburgerBtn.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
});

function closeMobileNav() {
    mobileNav.classList.remove('open');
}

// ──────────────────────────────────────────────────────────────────────────────
// SECTION LINKS (hero, cards etc.)
// ──────────────────────────────────────────────────────────────────────────────

document.getElementById('read-hero-btn')?.addEventListener('click', () => {
    openArticleModal(1);
});

document.querySelectorAll('.card-read-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cardId = parseInt(btn.dataset.card);
        openArticleModal(cardId);
        increaseHorror(10);
    });
});

document.querySelectorAll('[data-trigger-horror="true"]').forEach(el => {
    el.addEventListener('click', (e) => {
        e.preventDefault();
        increaseHorror(30);
        triggerMicroScare();
    });
});

document.getElementById('label-link')?.addEventListener('click', () => showSection('cases'));

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        filterCases(filter);
    });
});

// ──────────────────────────────────────────────────────────────────────────────
// ARTICLE MODAL
// ──────────────────────────────────────────────────────────────────────────────

const articleModal   = document.getElementById('article-modal');
const modalContent   = document.getElementById('modal-content');
const modalCloseBtn  = document.getElementById('modal-close');

function openArticleModal(cardId) {
    const data = ARTICLE_CONTENT[cardId];
    if (!data) return;

    modalContent.innerHTML = `
        <h2>${data.title}</h2>
        <div class="modal-meta">${data.meta}</div>
        ${data.body}
    `;
    articleModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    playCreepyClick();
}

modalCloseBtn.addEventListener('click', () => {
    articleModal.classList.add('hidden');
    document.body.style.overflow = '';
});

articleModal.addEventListener('click', (e) => {
    if (e.target === articleModal) {
        articleModal.classList.add('hidden');
        document.body.style.overflow = '';
    }
});

// ──────────────────────────────────────────────────────────────────────────────
// POPULATE DYNAMIC CONTENT
// ──────────────────────────────────────────────────────────────────────────────

function populateCasesTable(cases) {
    const tbody = document.getElementById('cases-tbody');
    if (!tbody) return;
    tbody.innerHTML = cases.map(c => `
        <tr data-cycle="${c.cycle}">
            <td style="font-family:var(--font-mono);font-size:10px;color:var(--text-dim)">#${c.no}</td>
            <td><span class="case-name">${c.name}</span></td>
            <td>${c.age}</td>
            <td style="font-family:var(--font-mono);font-size:11px">${c.date}</td>
            <td>${c.location}</td>
            <td><span class="status-badge status-${c.status}">${
                c.status === 'missing'  ? '行方不明' :
                c.status === 'deceased' ? '死亡確認' : '不明'
            }</span></td>
        </tr>
    `).join('');
}

function filterCases(filter) {
    document.querySelectorAll('#cases-tbody tr').forEach(row => {
        if (filter === 'all' || row.dataset.cycle === filter) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function populateEvidence(items) {
    const grid = document.getElementById('evidence-grid');
    if (!grid) return;
    grid.innerHTML = items.map(item => `
        <div class="evidence-card" onclick="increaseHorror(5)">
            <div class="evidence-icon">${item.icon}</div>
            <div class="evidence-title">${item.title}</div>
            <div class="evidence-desc">${item.desc}</div>
            <div class="evidence-meta">${item.meta}</div>
        </div>
    `).join('');
}

function populateTestimonies(items) {
    const list = document.getElementById('testimony-list');
    if (!list) return;
    list.innerHTML = items.map(t => `
        <div class="testimony-card">
            <div class="testimony-profile">
                <div class="testimony-avatar">${t.avatar}</div>
                <div>
                    <div class="testimony-name">${t.name}</div>
                    <div class="testimony-label">${t.label}</div>
                    <div class="testimony-year">${t.year}</div>
                </div>
            </div>
            <div class="testimony-body">
                <blockquote class="testimony-quote">${t.quote}</blockquote>
                <p class="testimony-text">${t.text}</p>
            </div>
        </div>
    `).join('');
}

// ──────────────────────────────────────────────────────────────────────────────
// DYNAMIC WIDGETS
// ──────────────────────────────────────────────────────────────────────────────

function setCurrentDate() {
    const el = document.getElementById('current-date-label');
    if (el) {
        const now = new Date();
        el.textContent = `更新日: ${now.getFullYear()}年${now.getMonth()+1}月${now.getDate()}日`;
    }
}

function startVisitCounter() {
    const counterEl = document.getElementById('visit-counter');
    const sightEl2  = document.getElementById('sighting-count2');
    setInterval(() => {
        if (!isActive) return;
        visitSeconds++;
        if (counterEl) counterEl.textContent = visitSeconds;
        if (sightEl2)  sightEl2.textContent  = sightingCount;
    }, 1000);
}

function startSightingCounter() {
    const countEl = document.getElementById('sighting-count');

    // Random sightings over time
    const tick = () => {
        if (!isActive) return;
        const delay = 8000 + Math.random() * 15000;
        setTimeout(() => {
            sightingCount += Math.floor(Math.random() * 3) + 1;
            if (countEl) {
                countEl.textContent = sightingCount;
                countEl.style.animation = 'none';
                countEl.offsetHeight; // reflow
                countEl.style.animation = '';
            }
            tick();
        }, delay);
    };
    tick();
}

function animateDaysCounter() {
    const el = document.getElementById('days-counter');
    if (!el) return;
    // Next cycle ~2039
    const nextCycle = new Date('2039-10-15');
    const now = new Date();
    const diff = Math.floor((nextCycle - now) / (1000 * 60 * 60 * 24));
    let current = 0;
    const step = Math.ceil(diff / 60);
    const timer = setInterval(() => {
        current += step;
        if (current >= diff) {
            current = diff;
            clearInterval(timer);
        }
        el.textContent = current.toLocaleString('ja-JP');
    }, 30);
}

// Threat meter — increases with horrorLevel
function updateThreatMeter() {
    const fill  = document.getElementById('threat-fill');
    const label = document.getElementById('threat-label');
    if (!fill || !label) return;

    const pct = Math.min(horrorLevel, 100);
    fill.style.width = `${pct}%`;

    if (pct < 30)      label.textContent = '低 — 通常';
    else if (pct < 60) label.textContent = '中 — 注意';
    else if (pct < 85) label.textContent = '高 — 危険';
    else               label.textContent = '最大 — 即時退避';
}

// ──────────────────────────────────────────────────────────────────────────────
// HORROR MECHANICS
// ──────────────────────────────────────────────────────────────────────────────

function increaseHorror(amount) {
    if (!isActive) return;
    horrorLevel = Math.min(horrorLevel + amount, 100);
    updateThreatMeter();

    if (horrorLevel >= 100 && !scareTriggered) {
        scareTriggered = true;
        setTimeout(triggerJumpscare, 1200);
    }
}

function triggerMicroScare() {
    if (!isActive) return;
    flashlight.classList.add('flicker');
    playWhisperSound();

    const messages = [
        '⚠ 接続が不安定になっています...',
        '💀 彼はあなたを見ています',
        '🎈 排水溝の近くに赤い風船がある',
        '⚠ このページを閉じることをお勧めします',
        '💀 「下に来いよ、楽しいよ」',
    ];
    showToast(messages[Math.floor(Math.random() * messages.length)]);

    setTimeout(() => {
        flashlight.classList.remove('flicker');
    }, 2000);
}

function triggerJumpscare() {
    if (!isActive) return;

    // Black out
    flashlight.style.background = 'rgba(0,0,0,1)';
    playScreechSound();

    setTimeout(() => {
        scareOverlay.classList.remove('hidden');
        flashlight.style.background = '';
        flashlight.classList.add('flicker');

        setTimeout(() => {
            scareOverlay.classList.add('hidden');
            flashlight.classList.remove('flicker');
            scareTriggered = false;
            horrorLevel = 40;
            updateThreatMeter();
            showToast('💀 「They all float down here...」');
        }, 2500);
    }, 600);
}

// ──────────────────────────────────────────────────────────────────────────────
// MOUSE TRACKING (flashlight)
// ──────────────────────────────────────────────────────────────────────────────

document.addEventListener('mousemove', (e) => {
    if (!isActive) return;
    document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
    document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
});

// Horror increases as user scrolls deeper
document.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    if (pct > 0.5 && horrorLevel < 50) increaseHorror(5);
    if (pct > 0.8 && horrorLevel < 80) increaseHorror(10);
});

// Articles trigger horror
document.querySelectorAll('.article-card').forEach(card => {
    card.addEventListener('mouseenter', () => increaseHorror(3));
});

// Sighting list items — random flicker
function addLiveSighting() {
    const list = document.getElementById('sighting-list');
    if (!list) return;

    const messages = [
        'ウィッチャム通り — 排水溝から笑い声',
        '図書館前 — 赤い風船が1個浮いている',
        'Neibolt通り29番地 — 2階窓に人影',
        '子供が「ピエロに手招きされた」と証言',
        '公園の側溝から「下に来いよ」という声',
        '下水道工事現場 — 作業員が突然失踪',
    ];

    const item = document.createElement('li');
    item.className = 'sighting-item';
    item.style.opacity = '0';
    item.style.transition = 'opacity 0.5s';
    item.innerHTML = `
        <span class="sighting-time">たった今</span>
        <span class="sighting-text">${messages[Math.floor(Math.random()*messages.length)]}</span>
    `;

    list.insertBefore(item, list.firstChild);
    requestAnimationFrame(() => { item.style.opacity = '1'; });

    // Remove oldest if > 6
    const items = list.querySelectorAll('.sighting-item');
    if (items.length > 6) {
        const last = items[items.length - 1];
        last.style.opacity = '0';
        setTimeout(() => last.remove(), 500);
    }

    increaseHorror(5);
}

// New sightings randomly
function scheduleRandomSightings() {
    const delay = 12000 + Math.random() * 20000;
    setTimeout(() => {
        if (isActive) {
            addLiveSighting();
            scheduleRandomSightings();
        }
    }, delay);
}

// Ticker duplication for seamless loop
function initTicker() {
    const track = document.getElementById('ticker-track');
    if (!track) return;
    const clone = track.innerHTML;
    track.innerHTML += clone; // duplicate for seamless loop
}

// Footer creep text cycling
function initFooterCreep() {
    const el = document.getElementById('footer-creep');
    if (!el) return;
    const texts = [
        '「彼は排水溝の中にいる」',
        '「They all float down here」',
        '「You\'ll float too」',
        '「27年後にまた会おう」',
        '「下に来いよ、怖くないよ」',
    ];
    let i = 0;
    setInterval(() => {
        i = (i + 1) % texts.length;
        el.style.opacity = '0';
        setTimeout(() => {
            el.textContent = texts[i];
            el.style.opacity = '';
        }, 500);
    }, 6000);
}

// Hero illustration — eyes appear
function initHeroEyes() {
    const illus = document.getElementById('hero-illustration');
    if (!illus) return;
    illus.addEventListener('mouseenter', () => {
        increaseHorror(8);
        playWhisperSound();
        showToast('⚠ 排水溝の中に何かいる...');
    });
}

// ──────────────────────────────────────────────────────────────────────────────
// TOAST
// ──────────────────────────────────────────────────────────────────────────────

function showToast(msg) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('fade-out');
        toast.addEventListener('animationend', () => toast.remove());
    }, 4000);
}

// ──────────────────────────────────────────────────────────────────────────────
// WEB AUDIO
// ──────────────────────────────────────────────────────────────────────────────

function startAmbientDrone() {
    if (!audioCtx) return;
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc1.type = 'sawtooth';
    osc1.frequency.value = 40;
    osc2.type = 'triangle';
    osc2.frequency.value = 40.4;

    filter.type = 'lowpass';
    filter.frequency.value = 80;

    gain.gain.value = 0.04;

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    osc1.start();
    osc2.start();

    // Breathe
    let t = 0;
    setInterval(() => {
        t += 0.05;
        filter.frequency.value = 70 + Math.sin(t) * 25;
    }, 100);
}

function playWhisperSound() {
    if (!audioCtx) return;
    const buf = createNoise();
    if (!buf) return;
    const f = audioCtx.createBiquadFilter();
    const g = audioCtx.createGain();
    f.type = 'bandpass';
    f.frequency.value = 500;
    f.Q.value = 2;
    g.gain.setValueAtTime(0.08, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.5);
    buf.connect(f); f.connect(g); g.connect(audioCtx.destination);
    buf.start(); buf.stop(audioCtx.currentTime + 1.6);
}

function playCreepyClick() {
    if (!audioCtx) return;
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = 'triangle';
    o.frequency.value = 100;
    g.gain.setValueAtTime(0.12, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.06);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + 0.07);
}

function playScreechSound() {
    if (!audioCtx) return;
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    const noise = createNoise();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(1200, audioCtx.currentTime);
    o.frequency.linearRampToValueAtTime(80, audioCtx.currentTime + 0.9);
    g.gain.setValueAtTime(0.6, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.0);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + 1.0);

    if (noise) {
        const ng = audioCtx.createGain();
        ng.gain.setValueAtTime(0.35, audioCtx.currentTime);
        ng.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.7);
        noise.connect(ng); ng.connect(audioCtx.destination);
        noise.start(); noise.stop(audioCtx.currentTime + 0.8);
    }
}

function createNoise() {
    if (!audioCtx) return null;
    try {
        const size = audioCtx.sampleRate * 2;
        const buf  = audioCtx.createBuffer(1, size, audioCtx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < size; i++) data[i] = Math.random() * 2 - 1;
        const src = audioCtx.createBufferSource();
        src.buffer = buf;
        return src;
    } catch { return null; }
}

// ──────────────────────────────────────────────────────────────────────────────
// STARTUP
// ──────────────────────────────────────────────────────────────────────────────

// These run after gate is opened
function onSiteReady() {
    initTicker();
    initFooterCreep();
    initHeroEyes();
    scheduleRandomSightings();

    // Random micro scares on a timer
    const scareCycle = () => {
        const delay = 25000 + Math.random() * 35000;
        setTimeout(() => {
            if (isActive && horrorLevel > 20) triggerMicroScare();
            scareCycle();
        }, delay);
    };
    scareCycle();
}

// Patch the gate listener to also call onSiteReady
const _origGateClick = gateEnterBtn.onclick;
gateEnterBtn.addEventListener('click', () => {
    setTimeout(onSiteReady, 1200);
});

// Ticker init runs immediately (duplication)
document.addEventListener('DOMContentLoaded', initTicker);
