// 1. 設定値（定数）の定義
const WORK_TIME = 25 * 60; // 作業時間：25分（1500秒）
const BREAK_TIME = 5 * 60; // 休憩時間：5分（300秒）

// 2. 変化する状態（変数）の管理
let timeLeft = WORK_TIME;  // 残り時間（秒）
let isWorkMode = true;     // trueなら作業中、falseなら休憩中
let timerId = null;        // setIntervalのIDを保存（停止するときに使う）

// 3. HTMLの要素（部品）を取得
const statusEl = document.getElementById("status");
const timerEl = document.getElementById("timer");
const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");
const modeBtn = document.getElementById("mode-btn");

// 4. 画面表示とタブタイトルを更新する関数
function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60); // 分を計算（小数点切り捨て）
  const seconds = timeLeft % 60;             // 秒を計算（60で割った余り）

  // 1桁のときに「05:09」のように0埋めする
  const formattedTime =
    String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");

  timerEl.textContent = formattedTime;

  // ブラウザのタブタイトルにも残り時間を表示
  const modeText = isWorkMode ? "作業中" : "休憩中";
  document.title = `${formattedTime} - ${modeText} | ポモドーロ・タイマー`;
}

// 5. モード（作業 ⇔ 休憩）を切り替える関数
function switchMode() {
  // 動いているタイマーがあれば止める
  clearInterval(timerId);
  timerId = null;
  startBtn.textContent = "スタート";

  // モードを反転させる
  isWorkMode = !isWorkMode;

  if (isWorkMode) {
    timeLeft = WORK_TIME;
    statusEl.textContent = "作業中";
    modeBtn.textContent = "休憩に切替";
    document.body.className = "work-mode";
  } else {
    timeLeft = BREAK_TIME;
    statusEl.textContent = "休憩中";
    modeBtn.textContent = "作業に切替";
    document.body.className = "break-mode";
  }

  updateDisplay();
}

// 6. 「スタート / 一時停止」ボタンの処理
startBtn.addEventListener("click", () => {
  if (timerId !== null) {
    // すでに動いている場合 → 一時停止する
    clearInterval(timerId);
    timerId = null;
    startBtn.textContent = "再開";
  } else {
    // 止まっている場合 → 1秒（1000ミリ秒）ごとにカウントダウン開始
    startBtn.textContent = "一時停止";
    timerId = setInterval(() => {
      timeLeft--;
      updateDisplay();

      // 0秒になったら通知して自動でモード切替
      if (timeLeft <= 0) {
        clearInterval(timerId);
        timerId = null;
        alert(isWorkMode ? "作業終了！5分間休憩しましょう。" : "休憩終了！作業を再開しましょう。");
        switchMode();
      }
    }, 1000);
  }
});

//ボタンの処理
resetBtn.addEventListener("click", () => {
  clearInterval(timerId);
  timerId = null;
  startBtn.textContent = "スタート";
  timeLeft = isWorkMode ? WORK_TIME : BREAK_TIME;
  updateDisplay();
});

// ボタンの処理
modeBtn.addEventListener("click", switchMode);

// 初回読み込み時に画面を整える
updateDisplay();