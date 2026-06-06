const inpt = document.getElementById(`inpt`);
const button = document.getElementById(`sindan`);
const rslt = document.getElementById(`resultArea`);

const ans = [
  [`レリーフ：高品質`,`日本語名(カタカナ)`,`弱点`],
  [`レリーフ：高品質`,`中国語名`,`弱点/弱點`],//簡繫無区別
  [`レリーフ：高品質`,`中国語名(簡体)`,`弱点`],
  [`レリーフ：高品質`,`中国語名(繫体)`,`弱點`],
  [`レリーフ：高品質`,`日本語名(タイ文字)`,`จุดอ่อน`],
  [`レリーフ：高品質`,`英語名`,`kelemahan`],
  [`レリーフ：低密度`,`英語名`,`weakness`],
  [`レリーフ：低密度`,`ドイツ語名`,`Schwäche`],
  [`レリーフ：低密度`,`フランス語名`,`Faiblesse`],
  [`レリーフ：低密度`,`英語名`,`debolezza`],
  [`レリーフ：低密度`,`英語名`,`Debilidad`],
  [`レリーフ：低密度`,`英語名`,`Fraqueza`],
  [`レリーフ：未登場?`,`英語名`,`zwakte`],
  [`レリーフ：未登場?`,`英語名`,`słabość`],
  [`レリーフ：低密度`,`英語名(キリル文字)`,`Слабость`],
  [`レリーフ：低密度`,`韓国語名`,`약점`],
];

const lang = [
  [`日本語`,`ja`,`日`,`日本`],
  [`中国語`,`zh`,`中`,`漢字`,`漢`],//簡繫無区別
  [`簡体字`,`中国`,`簡体`,`簡`],
  [`繫体字`,`台湾華語`,`台湾`,`繫体`,`繫`,`弱點`],
  [`タイ語`,`th`,`泰`,`タイ`,`จุดอ่อน`],
  [`インドネシア語`,`id`,`尼`,`インドネシア`,`kelemahan`],
  [`英語`,`en`,`英`,`weakness`],
  [`ドイツ語`,`de`,`独`,`ドイツ`,`Schwäche`],
  [`フランス語`,`fr`,`仏`,`フランス`,`Faiblesse`],
  [`イタリア語`,`it`,`伊`,`イタリア`,`debolezza`],
  [`スペイン語`,`es`,`西`,`スペイン`,`Debilidad`],
  [`ポルトガル語`,`pt`,`葡`,`ポルトガル`,`Fraqueza`],
  [`オランダ語`,`nl`,`蘭`,`オランダ`,`zwakte`],
  [`ポーランド語`,`pl`,`波`,`ポーランド`,`słabość`],
  [`ロシア語`,`ru`,`露`,`ロシア`,`Слабость`],
  [`韓国語`,`ko`,`韓`,`韓国`,`약점`],
]

/**
 * @param {string} inp
 * @return {string} otpt
 */
function sindan(inp) {
  const index = lang.findIndex((str) => str.includes(inp));
  const inp2 = `${inp.replace("、詳細","")}`;
  const index2 = lang.findIndex((str) => str.includes(inp2));

  let rtrn
  if (index==-1) {
    if (index2!=-1) {
      rtrn = `${lang[index2][0]}版<br>${ans[index2][0]}<br>ポケモンの名前：${ans[index2][1]}<br>弱点の表記：${ans[index2][2]}`;
    } else {
      rtrn = ``
    }
  } else {
    rtrn = `${lang[index][0]}版　${ans[index][0]}`;
  }
  if (inpt.value ==`言語一覧`) {
    rtrn = `${lang[0][0]}`;
    for (let i = 1; i < lang.length; i++) {
        rtrn = `${rtrn}<br>${lang[i][0]}`;
    }
  }
  if (inpt.value ==`弱点の表記一覧`) {
    rtrn = `${ans[0][2]}`;
    for (let i = 1; i < lang.length; i++) {
        rtrn = `${rtrn}<br>${ans[i][2]}`;
    }
    rtrn = `${rtrn.replace("<br>弱点/弱點","")}`;
  }
  if (inpt.value ==`弱点`) {
    rtrn = `日本語版もしくは簡体字版<br>レリーフ：高品質`;
  }
  if (inpt.value ==`弱点、詳細`) {
    rtrn = `日本語版もしくは簡体字版<br>ポケモンの名前：日本語名(カタカナ)もしくは中国語名(簡体字)<br>レリーフ：高品質<br>弱点の表記：弱点`;
  }
  
  //return rtrn;
  document.getElementById(`kekka`).innerHTML = rtrn;
  console.log(rtrn);
}

button.addEventListener(
  `click`,
  function () {
    //console.log(sindan.rtrn);
    sindan(inpt.value);
  }
);
//sindan(`簡体字`);