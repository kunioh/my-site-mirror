// app.js

// 書名データ
const BIBLE_BOOKS = [
    { id: "Gen", jp: "創世記", ch: 50 }, { id: "Exod", jp: "出エジプト記", ch: 40 },
    { id: "Lev", jp: "レビ記", ch: 27 }, { id: "Num", jp: "民数記", ch: 36 },
    { id: "Deut", jp: "申命記", ch: 34 }, { id: "Josh", jp: "ヨシュア記", ch: 24 },
    { id: "Judg", jp: "士師記", ch: 21 }, { id: "Ruth", jp: "ルツ記", ch: 4 },
    { id: "1Sam", jp: "サムエル記上", ch: 31 }, { id: "2Sam", jp: "サムエル記下", ch: 24 },
    { id: "1Kgs", jp: "列王記上", ch: 22 }, { id: "2Kgs", jp: "列王記下", ch: 25 },
    { id: "1Chr", jp: "歴代誌上", ch: 29 }, { id: "2Chr", jp: "歴代誌下", ch: 36 },
    { id: "Ezra", jp: "エズラ記", ch: 10 }, { id: "Neh", jp: "ネヘミヤ記", ch: 13 },
    { id: "Esth", jp: "エステル記", ch: 10 }, { id: "Job", jp: "ヨブ記", ch: 42 },
    { id: "Ps", jp: "詩篇", ch: 150 }, { id: "Prov", jp: "箴言", ch: 31 },
    { id: "Eccl", jp: "コヘレトの言葉", ch: 12 }, { id: "Song", jp: "雅歌", ch: 8 },
    { id: "Isa", jp: "イザヤ書", ch: 66 }, { id: "Jer", jp: "エレミヤ書", ch: 52 },
    { id: "Lam", jp: "哀歌", ch: 5 }, { id: "Ezek", jp: "エゼキエル書", ch: 48 },
    { id: "Dan", jp: "ダニエル書", ch: 12 }, { id: "Hos", jp: "ホセア書", ch: 14 },
    { id: "Joel", jp: "ヨエル書", ch: 3 }, { id: "Amos", jp: "アモス書", ch: 9 },
    { id: "Obad", jp: "オバデヤ書", ch: 1 }, { id: "Jonah", jp: "ヨナ書", ch: 4 },
    { id: "Mic", jp: "ミカ書", ch: 7 }, { id: "Nah", jp: "ナホム書", ch: 3 },
    { id: "Hab", jp: "ハバクク書", ch: 3 }, { id: "Zeph", jp: "ゼパニヤ書", ch: 3 },
    { id: "Hag", jp: "ハガイ書", ch: 2 }, { id: "Zech", jp: "ゼカリヤ書", ch: 14 },
    { id: "Mal", jp: "マラキ書", ch: 4 },
    { id: "Matt", jp: "マタイによる福音書", ch: 28 }, { id: "Mark", jp: "マルコによる福音書", ch: 16 },
    { id: "Luke", jp: "ルカによる福音書", ch: 24 }, { id: "John", jp: "ヨハネによる福音書", ch: 21 },
    { id: "Acts", jp: "使徒言行録", ch: 28 }, { id: "Rom", jp: "ローマの信徒への手紙", ch: 16 },
    { id: "1Cor", jp: "コリントの信徒への手紙一", ch: 16 }, { id: "2Cor", jp: "コリントの信徒への手紙二", ch: 13 },
    { id: "Gal", jp: "ガラテヤの信徒への手紙", ch: 6 }, { id: "Eph", jp: "エフェソの信徒への手紙", ch: 6 },
    { id: "Phil", jp: "フィリピの信徒への手紙", ch: 4 }, { id: "Col", jp: "コロサイの信徒への手紙", ch: 4 },
    { id: "1Thess", jp: "テサロニケの信徒への手紙一", ch: 5 }, { id: "2Thess", jp: "テサロニケの信徒への手紙二", ch: 3 },
    { id: "1Tim", jp: "テモテへの手紙一", ch: 6 }, { id: "2Tim", jp: "テモテへの手紙二", ch: 4 },
    { id: "Titus", jp: "テトスへの手紙", ch: 3 }, { id: "Phlm", jp: "フィレモンへの手紙", ch: 1 },
    { id: "Heb", jp: "ヘブライ人への手紙", ch: 13 }, { id: "Jas", jp: "ヤコブの手紙", ch: 5 },
    { id: "1Pet", jp: "ペトロの手紙一", ch: 5 }, { id: "2Pet", jp: "ペトロの手紙二", ch: 3 },
    { id: "1John", jp: "ヨハネの手紙一", ch: 5 }, { id: "2John", jp: "ヨハネの手紙二", ch: 1 },
    { id: "3John", jp: "ヨハネの手紙三", ch: 1 }, { id: "Jude", jp: "ユダの手紙", ch: 1 },
    { id: "Rev", jp: "ヨハネの黙示録", ch: 22 }
];

// 翻訳名マッピング
const TRANSLATION_NAMES = {
    'bible_skk': '教会共同訳',
    'bible_new_inter': '新共同訳',
    'bible_shinkai_2017': '新改訳2017',
    'bible_esv': 'ESV',
    'bible_lb': 'リビング',
    'bible_colloquial': '口語訳'
};

// 状態管理
let currentState = {
    translation: 'bible_shinkai_2017',
    bookId: 'Gen',
    chapter: 1,
    fontSize: 20
};

// DOM要素
const headerBookChapter = document.getElementById('header-book-chapter');
const headerTranslation = document.getElementById('header-translation');
const textContainer = document.getElementById('bible-text');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const headerTitleArea = document.getElementById('header-title-area');

// モーダル要素（設定モーダルは削除したのでここからも消す）
const modalBook = document.getElementById('modal-book-select');
const modalChapter = document.getElementById('modal-chapter-select');
const modalSearch = document.getElementById('modal-search');

// ----------------------------------------------------------------------------
// 初期化・認証チェック
// ----------------------------------------------------------------------------
(async function init() {
    try {
        const res = await fetch('api.php?action=check_session');
        const data = await res.json();
        
        if (!data.logged_in) { 
            window.location.href = 'login.html'; 
            return; 
        }
        
		window.currentUser = data.user;

        // DBの設定値を適用
        if (window.currentUser.font_size) {
            currentState.fontSize = parseInt(window.currentUser.font_size);
            applyFontSize();
        }
        if (window.currentUser.translation) {
            currentState.translation = window.currentUser.translation;
        }

        // ★追加: 前回の続きから開く設定
        if (window.currentUser.last_book) {
            currentState.bookId = window.currentUser.last_book;
        }
        if (window.currentUser.last_chapter) {
            currentState.chapter = parseInt(window.currentUser.last_chapter);
        }

        // データの読み込み
        loadChapter();
        
    } catch (e) {
        console.error(e);
    }
})();

// ----------------------------------------------------------------------------
// イベントリスナー設定
// ----------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    // ヘッダーナビゲーション
    if (btnPrev) btnPrev.addEventListener('click', () => changeChapter(-1));
    if (btnNext) btnNext.addEventListener('click', () => changeChapter(1));
    
    // タイトルクリックで書巻選択へ
    if (headerTitleArea) {
        headerTitleArea.addEventListener('click', () => {
            openBookModal();
        });
    }

    // モーダル閉じるボタン
    document.querySelectorAll('.close-modal').forEach(span => {
        span.addEventListener('click', (e) => {
            e.target.closest('.modal').classList.add('hidden');
        });
    });

    // モーダル外側クリックで閉じる
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.add('hidden');
        }
    });

    // 検索実行
    const searchBtn = document.getElementById('do-search');
    if (searchBtn) searchBtn.addEventListener('click', executeSearch);
    
    // ★重要: ここにあった「設定スライダー」や「翻訳プルダウン」のリスナーは
    // HTMLから要素を消したので、全て削除しました。
    // 残っているとエラーでボタンが動かなくなります。
});

// ----------------------------------------------------------------------------
// 聖書データ取得・表示
// ----------------------------------------------------------------------------
async function loadChapter(targetVerse = null) {
    const loading = document.getElementById('loading');
    if (loading) loading.style.display = 'block';
    if (textContainer) textContainer.innerHTML = '';
    updateHeader();

    try {
        const params = new URLSearchParams({
            action: 'get_chapter',
            trans: currentState.translation,
            book: currentState.bookId,
            chapter: currentState.chapter
        });

        const res = await fetch(`api.php?${params}`);
        if (!res.ok) throw new Error('Network response');
        
		const data = await res.json();
        if (data.error) throw new Error(data.error);

        renderText(data);
        if (loading) loading.style.display = 'none';

        // ★追加: ページ読み込みに成功したら、その位置を保存する
        saveCurrentProgress(); 

        if (targetVerse) {
            const verseEl = document.getElementById(`verse-${targetVerse}`);
            if (verseEl) verseEl.scrollIntoView({behavior: "smooth", block: "center"});
        } else {
            const container = document.getElementById('bible-text-container');
            if (container) container.scrollTop = 0;
        }

    } catch (error) {
        console.error(error);
        if (textContainer) textContainer.innerHTML = '<p>読み込みに失敗しました。</p>';
        if (loading) loading.style.display = 'none';
    }
}

function renderText(data) {
    if (!textContainer) return;
    let html = '';
    data.forEach(item => {
        const parts = item.key.split('.');
        const verseNum = parts[2];
        html += `<p id="verse-${verseNum}"><sup class="verse-num">${verseNum}</sup> ${item.text}</p>`;
    });
    textContainer.innerHTML = html;
    applyFontSize();
}

function updateHeader() {
    const book = BIBLE_BOOKS.find(b => b.id === currentState.bookId);
    if (book) {
        if (headerBookChapter) headerBookChapter.textContent = `${book.jp} ${currentState.chapter}`;
        if (headerTranslation) headerTranslation.textContent = `(${TRANSLATION_NAMES[currentState.translation]})`;
    }
}

function changeChapter(delta) {
    const bookIndex = BIBLE_BOOKS.findIndex(b => b.id === currentState.bookId);
    if (bookIndex === -1) return;

    let newChapter = currentState.chapter + delta;
    const currentBook = BIBLE_BOOKS[bookIndex];

    if (newChapter < 1) {
        if (bookIndex > 0) {
            currentState.bookId = BIBLE_BOOKS[bookIndex - 1].id;
            currentState.chapter = BIBLE_BOOKS[bookIndex - 1].ch;
        } else { return; }
    } else if (newChapter > currentBook.ch) {
        if (bookIndex < BIBLE_BOOKS.length - 1) {
            currentState.bookId = BIBLE_BOOKS[bookIndex + 1].id;
            currentState.chapter = 1;
        } else { return; }
    } else {
        currentState.chapter = newChapter;
    }
    loadChapter();
}

function saveCurrentProgress() {
    // ログインしていない場合や初期化前はスキップ
    if (!window.currentUser) return;

    fetch('api.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            action: 'update_progress',
            book: currentState.bookId,
            chapter: currentState.chapter
        })
    }).catch(err => console.error("進捗保存エラー:", err));
}

// ----------------------------------------------------------------------------
// ユーティリティ
// ----------------------------------------------------------------------------

function applyFontSize() {
    if (textContainer) {
        textContainer.style.fontSize = currentState.fontSize + 'px';
    }
}

// ----------------------------------------------------------------------------
// 検索・書巻選択モーダル関連
// ----------------------------------------------------------------------------

function openBookModal() {
    const transSelect = document.getElementById('modal-book-trans-select');
    if (transSelect) {
        transSelect.innerHTML = ''; 
        for (const [key, name] of Object.entries(TRANSLATION_NAMES)) {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = name;
            if (key === currentState.translation) option.selected = true;
            transSelect.appendChild(option);
        }
        transSelect.onchange = (e) => {
            currentState.translation = e.target.value;
            loadChapter(); 
        };
    }

    const listOt = document.getElementById('book-list-ot');
    const listNt = document.getElementById('book-list-nt');
    
    if (listOt && listNt) {
        listOt.innerHTML = '';
        listNt.innerHTML = '';
        BIBLE_BOOKS.forEach((book, index) => {
            const div = document.createElement('div');
            div.className = 'grid-item';
            div.textContent = book.jp;
            div.onclick = () => openChapterModal(book);
            if (index < 39) listOt.appendChild(div);
            else listNt.appendChild(div);
        });
    }
    if (modalBook) modalBook.classList.remove('hidden');
}

function openChapterModal(book) {
    if (modalBook) modalBook.classList.add('hidden');
    const title = document.getElementById('selected-book-title');
    if (title) title.textContent = book.jp;
    
    const list = document.getElementById('chapter-list');
    if (list) {
        list.innerHTML = '';
        const backBtn = document.querySelector('.back-to-books');
        if (backBtn) {
            backBtn.onclick = () => {
                if (modalChapter) modalChapter.classList.add('hidden');
                if (modalBook) modalBook.classList.remove('hidden');
            };
        }
        for (let i = 1; i <= book.ch; i++) {
            const div = document.createElement('div');
            div.className = 'grid-item';
            div.textContent = i;
            div.onclick = () => {
                currentState.bookId = book.id;
                currentState.chapter = i;
                if (modalChapter) modalChapter.classList.add('hidden');
                loadChapter();
            };
            list.appendChild(div);
        }
    }
    if (modalChapter) modalChapter.classList.remove('hidden');
}

function openSearchModal() {
    if (modalSearch) modalSearch.classList.remove('hidden');
    const input = document.getElementById('search-input');
    if (input) input.focus();
}

async function executeSearch() {
    const input = document.getElementById('search-input');
    const resultContainer = document.getElementById('search-results');
    
    if (!input || !resultContainer) return;

    const term = input.value;
    if (term.length < 2) {
        resultContainer.innerHTML = '<p style="color:red;">2文字以上入力してください</p>';
        return;
    }
    
    resultContainer.innerHTML = '検索中...';
    
    try {
        const res = await fetch(`api.php?action=search&term=${encodeURIComponent(term)}&trans=${currentState.translation}`);
        const data = await res.json();
        
        resultContainer.innerHTML = '';
        if (data.length === 0) {
            resultContainer.innerHTML = '見つかりませんでした。';
            return;
        }

        data.forEach(item => {
            const parts = item.key.split('.');
            const bId = parts[0];
            const ch = parseInt(parts[1]);
            const v = parts[2];
            const bookMeta = BIBLE_BOOKS.find(b => b.id === bId);
            const bookName = bookMeta ? bookMeta.jp : bId;

            const div = document.createElement('div');
            div.className = 'search-result-item';
            div.innerHTML = `
                <div class="search-result-key">${bookName} ${ch}:${v}</div>
                <div>${item.text}</div>
            `;
            div.onclick = () => {
                currentState.bookId = bId;
                currentState.chapter = ch;
                if (modalSearch) modalSearch.classList.add('hidden');
                loadChapter(v);
            };
            resultContainer.appendChild(div);
        });
    } catch (e) {
        console.error(e);
        resultContainer.innerHTML = 'エラーが発生しました';
    }
}