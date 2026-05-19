// 1. 配列を用意する（今回はよく使われる短い書き方で！）
const colors = ['🔴 コーラルレッド', '🔵 オーシャンブルー', '🟡 サンフラワーイエロー', '🟢 ミントグリーン'];

// 2. HTMLのリスト(ol)を取得する
const list = document.getElementById('color-list');

// 3. 【今回の主役】for文を使って、配列の中身を自動で取り出す！
// ロボットへの指示：「i(番号)を0からスタートして、データの個数(length)未満の間、1ずつ増やしながら繰り返して！」
for (let i = 0; i < colors.length; i++) {

  // 今「i」番目に入っている色を取り出して、HTMLに追加する
  list.innerHTML += '<li>' + colors[i] + '</li>';

}