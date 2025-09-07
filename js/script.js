function checkAnswers() {
  let score = 0;

  // الإجابات الصحيحة
  const correctAnswers = {
    q1: 1,
    q2: 0,
    q3: 0,
    q4: 1,
    q5: 2,
    q6: 1,
    q7: 0,
    q8: 1,
    q9: 1,
    q10: 1
  };

  for (let i = 1; i <= 10; i++) {
    let radios = document.getElementsByName("q" + i);
    let feedback = document.getElementById("f" + i);
    let answered = false;
    for (let j = 0; j < radios.length; j++) {
      if (radios[j].checked) {
        answered = true;
        if (j === correctAnswers["q" + i]) {
          score++;
          feedback.innerHTML = "✅ إجابة صحيحة";
          feedback.className = "feedback correct";
        } else {
          feedback.innerHTML = "❌ إجابة خاطئة";
          feedback.className = "feedback wrong";
        }
      }
    }
    if (!answered) {
      feedback.innerHTML = "❌ لم يتم اختيار إجابة";
      feedback.className = "feedback wrong";
    }
  }

  document.getElementById("result").innerHTML = "نتيجتك: " + score + " من 10";
}