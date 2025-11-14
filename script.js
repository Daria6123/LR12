const beginnerWords = [
  {en: "hello", ua: "привіт"},
  {en: "goodbye", ua: "до побачення"},
  {en: "please", ua: "будь ласка"},
  {en: "thank you", ua: "дякую"},
  {en: "sorry", ua: "вибач"},
  {en: "yes", ua: "так"},
  {en: "no", ua: "ні"},
  {en: "morning", ua: "ранок"},
  {en: "night", ua: "ніч"},
  {en: "friend", ua: "друг"}
];
const mediumWords = [
  {en: "sometimes", ua: "іноді"},
  {en: "often", ua: "часто"},
  {en: "rarely", ua: "рідко"},
  {en: "usually", ua: "зазвичай"},
  {en: "because", ua: "тому що"},
  {en: "before", ua: "до"},
  {en: "after", ua: "після"},
  {en: "enough", ua: "достатньо"},
  {en: "almost", ua: "майже"},
  {en: "already", ua: "вже"}
];
const advancedWords = [
  {en: "always", ua: "завжди"},
  {en: "nevertheless", ua: "тим не менше"},
  {en: "although", ua: "хоча"},
  {en: "therefore", ua: "тому"},
  {en: "consequently", ua: "внаслідок цього"},
  {en: "despite", ua: "незважаючи на"},
  {en: "meanwhile", ua: "тим часом"},
  {en: "however", ua: "проте"},
  {en: "eventually", ua: "зрештою"},
  {en: "furthermore", ua: "крім того"}
];
let shuffled, index, correct, wrong;
function resetTest() {
   const difficulty = $("#difficulty").val();
    if(difficulty === "beginner") shuffled = beginnerWords.slice().sort(() => Math.random() - 0.5);
    else if(difficulty === "medium") shuffled = mediumWords.slice().sort(() => Math.random() - 0.5);
    else shuffled = advancedWords.slice().sort(() => Math.random() - 0.5);
  index = 0; correct = 0; wrong = 0;
  $("#correct").text(0);
  $("#wrong").text(0);
  $("#retry").hide();
  $("#check").show();
  $("#input").prop("disabled", false);
  $("#showAnswers").hide(); 
  showWord();
}
function showWord() {
  $("#word").text(shuffled[index].en);
  $("#progress").text((index + 1) + "/" + shuffled.length);
  $("#input").val("");
}
$("#check").click(() => {
  const userInput = $("#input").val().trim().toLowerCase();
  if (!userInput) return alert("Введіть переклад!");
  if (userInput === shuffled[index].ua) correct++;
  else wrong++;
  $("#correct").text(correct);
  $("#wrong").text(wrong);
  index++;
  if (index < shuffled.length) {
    showWord();
  } else {
    $("#word").text("Готово!");
    $("#check").hide();
    $("#input").prop("disabled", true);
    $("#retry").show();
    $("#showAnswers").show(); 
    showLevel();
  }
});
function showLevel() {
  let level = "";
  if (correct >= 9) level = "Високий рівень";
  else if (correct >= 6) level = "Середній рівень";
  else level = "Початковий рівень";
  $("#levelText").text(level);
  $(".overlay, #resultModal").show();
}
$("#showAnswers").click(() => {
  const $answers = $("#answers").empty(); 
  shuffled.forEach(w => { 
    $answers.append($("<li>").text(`${w.en} — ${w.ua}`));
  });
  $(".overlay, #answersModal").show();
});
$("#retry").click(() => {
  resetTest();
});
$("#difficulty").change(() => resetTest());
resetTest();