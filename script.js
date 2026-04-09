/**
 * Brawl Stars Brawler Database
 * Shelly to Sirius - Complete List
 */

const brawlers = [
    // 初期
    { name: "シェリー", rarity: "初期", role: "アタッカー", image: "images/16000000.png", hp: 75, atk: 85 }, //

    // レア
    { name: "ニタ", rarity: "レア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon2.png", hp: 80, atk: 70 }, //
    { name: "コルト", rarity: "レア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon3.png", hp: 55, atk: 95 }, //
    { name: "ブル", rarity: "レア", role: "タンク", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon4.png", hp: 100, atk: 90 }, //
    { name: "ブロック", rarity: "レア", role: "スナイパー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon5.png", hp: 50, atk: 95 }, //
    { name: "エル・プリモ", rarity: "レア", role: "タンク", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon7.png", hp: 100, atk: 75 }, //
    { name: "バーリー", rarity: "レア", role: "グレネーディア", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon5.png", hp: 50, atk: 80 }, //
    { name: "ポコ", rarity: "レア", role: "サポート", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon8.png", hp: 70, atk: 50 }, //
    { name: "ローサ", rarity: "レア", role: "タンク", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon9.png", hp: 95, atk: 70 }, //
    
    // スーパーレア
    { name: "ジェシー", rarity: "スーパーレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon10.png", hp: 65, atk: 70 }, //
    { name: "ダイナマイク", rarity: "スーパーレア", role: "グレネーディア", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon11.png", hp: 45, atk: 100 }, //
    { name: "ティック", rarity: "スーパーレア", role: "グレネーディア", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon12.png", hp: 35, atk: 95 }, //
    { name: "8ビット", rarity: "スーパーレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon13.png", hp: 90, atk: 100 }, //
    { name: "リコ", rarity: "スーパーレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon14.png", hp: 50, atk: 95 }, //
    { name: "ダリル", rarity: "スーパーレア", role: "タンク", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon15.png", hp: 95, atk: 85 }, //
    { name: "ペニー", rarity: "スーパーレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon16.png", hp: 65, atk: 75 }, //
    { name: "カール", rarity: "スーパーレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon17.png", hp: 85, atk: 70 }, //
    { name: "ジャッキー", rarity: "スーパーレア", role: "タンク", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon18.png", hp: 95, atk: 75 }, //
    { name: "ガス", rarity: "スーパーレア", role: "サポート", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon19.png", hp: 65, atk: 70 }, //

    // ハイパーレア
    { name: "ボウ", rarity: "ハイパーレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon20.png", hp: 75, atk: 85 }, //
    { name: "Emz", rarity: "ハイパーレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon21.png", hp: 70, atk: 85 }, //
    { name: "ストゥー", rarity: "ハイパーレア", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon22.png", hp: 60, atk: 80 }, //
    { name: "エリザベス", rarity: "ハイパーレア", role: "スナイパー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon23.png", hp: 40, atk: 100 }, //
    { name: "パム", rarity: "ハイパーレア", role: "サポート", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon24.png", hp: 90, atk: 65 }, //
    { name: "フランケン", rarity: "ハイパーレア", role: "タンク", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon25.png", hp: 110, atk: 85 }, //
    { name: "ビビ", rarity: "ハイパーレア", role: "タンク", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon26.png", hp: 85, atk: 80 }, //
    { name: "ビー", rarity: "ハイパーレア", role: "スナイパー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon27.png", hp: 45, atk: 100 }, //
    { name: "ナーニ", rarity: "ハイパーレア", role: "スナイパー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon28.png", hp: 40, atk: 110 }, //
    { name: "エドガー", rarity: "ハイパーレア", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon29.png", hp: 60, atk: 95 }, //
    { name: "グリフ", rarity: "ハイパーレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon30.png", hp: 70, atk: 95 }, //
    { name: "グロム", rarity: "ハイパーレア", role: "グレネーディア", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon31.png", hp: 60, atk: 95 }, //
    { name: "ボニー", rarity: "ハイパーレア", role: "スナイパー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon32.png", hp: 95, atk: 85 }, //
    { name: "ゲイル", rarity: "ハイパーレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon33.png", hp: 75, atk: 75 }, //
    { name: "コレット", rarity: "ハイパーレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon34.png", hp: 70, atk: 85 }, //
    { name: "ベル", rarity: "ハイパーレア", role: "スナイパー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon35.png", hp: 50, atk: 90 }, //
    { name: "アッシュ", rarity: "ハイパーレア", role: "タンク", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon36.png", hp: 95, atk: 85 }, //
    { name: "ローラ", rarity: "ハイパーレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon37.png", hp: 75, atk: 90 }, //
    { name: "サム", rarity: "ハイパーレア", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon38.png", hp: 90, atk: 80 }, //
    { name: "マンディ", rarity: "ハイパーレア", role: "スナイパー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon39.png", hp: 55, atk: 100 }, //
    { name: "メイジー", rarity: "ハイパーレア", role: "スナイパー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon40.png", hp: 70, atk: 90 }, //
    { name: "ハンク", rarity: "ハイパーレア", role: "タンク", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon41.png", hp: 100, atk: 80 }, //
    { name: "パール", rarity: "ハイパーレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon42.png", hp: 80, atk: 95 }, //
    { name: "ラリー&ローリー", rarity: "ハイパーレア", role: "グレネーディア", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon43.png", hp: 60, atk: 90 }, //
    { name: "アンジェロ", rarity: "ハイパーレア", role: "スナイパー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon44.png", hp: 50, atk: 105 }, //
    { name: "ベリー", rarity: "ハイパーレア", role: "サポート", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon81.png", hp: 55, atk: 85 }, //
    { name: "シェイド", rarity: "ハイパーレア", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon86.png", hp: 65, atk: 90 }, //
    { name: "ミープル", rarity: "ハイパーレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon87.png", hp: 70, atk: 65 }, //
    { name: "トランク", rarity: "ハイパーレア", role: "タンク", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon95.png", hp: 110, atk: 70 }, //

    // ウルトラレア
    { name: "モーティス", rarity: "ウルトラレア", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon45.png", hp: 75, atk: 80 }, //
    { name: "タラ", rarity: "ウルトラレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon46.png", hp: 65, atk: 85 }, //
    { name: "ジーン", rarity: "ウルトラレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon47.png", hp: 70, atk: 60 }, //
    { name: "MAX", rarity: "ウルトラレア", role: "サポート", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon48.png", hp: 60, atk: 75 }, //
    { name: "ミスターP", rarity: "ウルトラレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon49.png", hp: 60, atk: 70 }, //
    { name: "スプラウト", rarity: "ウルトラレア", role: "グレネーディア", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon50.png", hp: 60, atk: 85 }, //
    { name: "バイロン", rarity: "ウルトラレア", role: "サポート", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon51.png", hp: 50, atk: 80 }, //
    { name: "スクウィーク", rarity: "ウルトラレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon52.png", hp: 70, atk: 85 }, //
    { name: "ルー", rarity: "ウルトラレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon53.png", hp: 65, atk: 75 }, //
    { name: "ラフス", rarity: "ウルトラレア", role: "サポート", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon54.png", hp: 60, atk: 75 }, //
    { name: "バズ", rarity: "ウルトラレア", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon55.png", hp: 85, atk: 90 }, //
    { name: "ファング", rarity: "ウルトラレア", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon56.png", hp: 80, atk: 95 }, //
    { name: "イヴ", rarity: "ウルトラレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon57.png", hp: 55, atk: 85 }, //
    { name: "ジャネット", rarity: "ウルトラレア", role: "スナイパー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon58.png", hp: 70, atk: 80 }, //
    { name: "オーティス", rarity: "ウルトラレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon59.png", hp: 70, atk: 90 }, //
    { name: "バスター", rarity: "ウルトラレア", role: "タンク", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon60.png", hp: 95, atk: 75 }, //
    { name: "グレイ", rarity: "ウルトラレア", role: "サポート", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon61.png", hp: 65, atk: 80 }, //
    { name: "R-T", rarity: "ウルトラレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon62.png", hp: 80, atk: 85 }, //
    { name: "ウィロー", rarity: "ウルトラレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon63.png", hp: 55, atk: 85 }, //
    { name: "ダグ", rarity: "ウルトラレア", role: "サポート", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon64.png", hp: 100, atk: 75 }, //
    { name: "チャック", rarity: "ウルトラレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon65.png", hp: 85, atk: 80 }, //
    { name: "チャーリー", rarity: "ウルトラレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon66.png", hp: 65, atk: 85 }, //
    { name: "ミコ", rarity: "ウルトラレア", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon67.png", hp: 60, atk: 95 }, //
    { name: "メロディー", rarity: "ウルトラレア", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon78.png", hp: 75, atk: 80 }, //
    { name: "リリー", rarity: "ウルトラレア", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon79.png", hp: 80, atk: 90 }, //
    { name: "クランシー", rarity: "ウルトラレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon82.png", hp: 65, atk: 100 }, //
    { name: "モー", rarity: "ウルトラレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon83.png", hp: 60, atk: 95 }, //
    { name: "ジュジュ", rarity: "ウルトラレア", role: "グレネーディア", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon85.png", hp: 65, atk: 90 }, //
    { name: "オーリー", rarity: "ウルトラレア", role: "タンク", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon88.png", hp: 60, atk: 95 }, //
    { name: "フィンクス", rarity: "ウルトラレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon90.png", hp: 55, atk: 110 }, //
    { name: "ルミ", rarity: "ウルトラレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon91.png", hp: 70, atk: 60 }, //
    { name: "ジェヨン", rarity: "ウルトラレア", role: "サポート", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon93.png", hp: 75, atk: 90 }, //
    { name: "アリー", rarity: "ウルトラレア", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon94.png", hp: 65, atk: 70 }, //
    { name: "ミナ", rarity: "ウルトラレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon96.png", hp: 45, atk: 95 }, //
    { name: "ジギー", rarity: "ウルトラレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon97.png", hp: 80, atk: 85 }, //
    { name: "ジジ", rarity: "ウルトラレア", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon98.png", hp: 70, atk: 75 }, //
    { name: "グローウィー", rarity: "ウルトラレア", role: "サポート", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon100.png", hp: 65, atk: 95 }, //
    { name: "ナジア", rarity: "ウルトラレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon102.png", hp: 60, atk: 100 }, //

    // レジェンドレア
    { name: "スパイク", rarity: "レジェンドレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon68.png", hp: 45, atk: 100 }, //
    { name: "クロウ", rarity: "レジェンドレア", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon69.png", hp: 45, atk: 85 }, //
    { name: "レオン", rarity: "レジェンドレア", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon70.png", hp: 65, atk: 95 }, //
    { name: "サンディ", rarity: "レジェンドレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon71.png", hp: 75, atk: 80 }, //
    { name: "アンバー", rarity: "レジェンドレア", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon72.png", hp: 65, atk: 95 }, //
    { name: "メグ", rarity: "レジェンドレア", role: "タンク", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon73.png", hp: 100, atk: 80 }, //
    { name: "サージ", rarity: "レジェンドレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon74.png", hp: 65, atk: 95 }, //
    { name: "チェスター", rarity: "レジェンドレア", role: "アタッカー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon75.png", hp: 75, atk: 90 }, //
    { name: "コーデリアス", rarity: "レジェンドレア", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon76.png", hp: 65, atk: 95 }, //
    { name: "キット", rarity: "レジェンドレア", role: "サポート", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon77.png", hp: 60, atk: 85 }, //
    { name: "ドラコ", rarity: "レジェンドレア", role: "タンク", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon80.png", hp: 105, atk: 85 }, //
    { name: "ケンジ", rarity: "レジェンドレア", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon84.png", hp: 75, atk: 95 }, //
    { name: "ピアス", rarity: "レジェンドレア", role: "スナイパー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon99.png", hp: 45, atk: 115 }, // 

    // ウルトラレジェンド
    { name: "カゼ", rarity: "ウルトラレジェンド", role: "アサシン", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon92.png", hp: 65, atk: 100 }, // 
    { name: "シリウス", rarity: "ウルトラレジェンド", role: "コントローラー", image: "https://img.gamewith.jp/article_tools/brawlstars-jp/gacha/charaicon101.png", hp: 65, atk: 105 } //
];

// Elements
const container = document.getElementById('brawler-container');
const counter = document.getElementById('counter');
const searchInput = document.getElementById('brawler-search');
const filterBtns = document.querySelectorAll('.filter-btn');
const noResults = document.getElementById('no-results');

// Modal Elements
const modal = document.getElementById('brawler-modal');
const modalContent = document.getElementById('modal-content');
const closeModal = document.getElementById('close-modal');

/**
 * 詳細モーダルを表示
 */

function showDetail(brawler) {
    modalContent.innerHTML = `
        <div class="flex flex-col md:flex-row gap-8">
            <div class="w-full md:w-1/2 aspect-square rounded-2xl overflow-hidden bg-zinc-800 border-2 border-white/10">
                <img src="${brawler.image}" class="w-full h-full object-cover" 
                     onerror="this.src='https://via.placeholder.com/400x400?text=${brawler.name}'">
            </div>
            <div class="w-full md:w-1/2">
                <div class="inline-block px-3 py-1 bg-yellow-500 text-black font-black text-[10px] rounded mb-4 uppercase tracking-widest">
                    ${brawler.rarity}
                </div>
                <h2 class="text-4xl brawl-font mb-2 text-yellow-400">${brawler.name}</h2>
                <p class="text-xl font-bold text-zinc-400 mb-6 italic uppercase tracking-widest">${brawler.role}</p>
                
                <div class="space-y-6">
                    <div>
                        <div class="flex justify-between font-black mb-2 uppercase tracking-tighter text-red-500 text-sm">
                            <span>Attack Power</span><span>${brawler.atk}%</span>
                        </div>
                        <div class="h-4 bg-zinc-800 rounded-full overflow-hidden border border-white/5">
                            <div class="h-full bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]" style="width: ${brawler.atk}%"></div>
                        </div>
                    </div>
                    <div>
                        <div class="flex justify-between font-black mb-2 uppercase tracking-tighter text-blue-500 text-sm">
                            <span>Defense / HP</span><span>${brawler.hp}%</span>
                        </div>
                        <div class="h-4 bg-zinc-800 rounded-full overflow-hidden border border-white/5">
                            <div class="h-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]" style="width: ${brawler.hp}%"></div>
                        </div>
                    </div>
                </div>

                <div class="mt-8 p-4 bg-black/40 rounded-xl border border-white/5 text-sm text-zinc-400 italic">
                    <i class="fas fa-info-circle mr-2 text-yellow-500"></i>
                    ${brawler.name}は${brawler.role}クラスのキャラクターとして、戦場でユニークな立ち回りを見せます。
                </div>
            </div>
        </div>
    `;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // 背景スクロールを防止
}

/**
 * Brawler一覧をレンダリング
 */
function renderBrawlers(filterRarity = 'all', searchTerm = '') {
    container.innerHTML = '';
    let visibleCount = 0;

    const filtered = brawlers.filter(b => {
        const matchRarity = filterRarity === 'all' || b.rarity === filterRarity;
        const matchSearch = b.name.includes(searchTerm);
        return matchRarity && matchSearch;
    });

    filtered.forEach(b => {
        visibleCount++;
        const card = document.createElement('div');
        card.className = `brawler-card border-${b.rarity}`;
        
        card.innerHTML = `
            <div class="img-container">
                <img src="${b.image}" class="brawler-img" alt="${b.name}" 
                     onerror="this.src='https://via.placeholder.com/300x300?text=${b.name}'">
                <div class="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20">
                    ${b.rarity.replace('-', ' ')}
                </div>
            </div>
            <div class="p-6">
                <h3 class="text-2xl font-black italic uppercase mb-1 truncate">${b.name}</h3>
                <p class="text-xs font-bold text-zinc-500 mb-6 uppercase tracking-widest">${b.role}</p>
                
                <div class="space-y-4">
                    <div>
                        <div class="flex justify-between text-[10px] font-bold mb-1 opacity-50 uppercase">
                            <span>Attack</span><span>${b.atk}%</span>
                        </div>
                        <div class="stat-bar-container">
                            <div class="stat-bar-fill bg-red-500" style="width: ${b.atk}%"></div>
                        </div>
                    </div>
                    <div>
                        <div class="flex justify-between text-[10px] font-bold mb-1 opacity-50 uppercase">
                            <span>Defense / HP</span><span>${b.hp}%</span>
                        </div>
                        <div class="stat-bar-container">
                            <div class="stat-bar-fill bg-blue-500" style="width: ${b.hp}%"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // カードクリックで詳細を表示
        card.addEventListener('click', () => showDetail(b));
        container.appendChild(card);
    });

    counter.innerText = visibleCount;
    noResults.classList.toggle('hidden', visibleCount > 0);
}

// --- Events ---

// フィルターボタン
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active-filter'));
        btn.classList.add('active-filter');
        renderBrawlers(btn.dataset.rarity, searchInput.value);
    });
});

// 検索入力
searchInput.addEventListener('input', (e) => {
    const activeFilter = document.querySelector('.filter-btn.active-filter');
    renderBrawlers(activeFilter.dataset.rarity, e.target.value);
});

// モーダルを閉じる（ボタン）
closeModal.addEventListener('click', () => {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
});

// モーダルを閉じる（背景クリック）
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }
});

// ESCキーでモーダルを閉じる
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }
});

// Init
renderBrawlers();