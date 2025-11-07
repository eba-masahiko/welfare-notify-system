// ダークモード切替
document.getElementById('theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// 縦書き切替
document.getElementById('vertical-toggle').addEventListener('click', () => {
  document.getElementById('notification').classList.toggle('vertical');
});

// 音声読み上げ
document.getElementById('tts-button').addEventListener('click', () => {
  const msg = new SpeechSynthesisUtterance(
    document.getElementById('notification').innerText
  );
  msg.lang = 'ja-JP';
  speechSynthesis.speak(msg);
});

// 通知取得（デモ）
async function getNotification(userId) {
  const res = await fetch(`http://localhost:8000/notify/${userId}`);
  const data = await res.json();
  const main = document.getElementById('notification');
  main.innerHTML = `<p>${data.message}</p>`;
}
getNotification("001");
