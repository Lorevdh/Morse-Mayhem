    const morseMap = {
      A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.",
      G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..",
      M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.",
      S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-",
      Y: "-.--", Z: "--.."
    };

    const wordList = ["CODE", "MORSE", "SIGNAL", "BEEP", "RADIO", "WAVE", "DOT", "DASH", "HELLO", "WORLD"];
    let correctAnswer = "";
    let score = 0;

    function wordToMorse(word) {
      return word.toUpperCase().split('').map(c => morseMap[c] || '').join(' ');
    }

    function nextRound() {
      document.getElementById("feedback").innerText = "";
      const optionsDiv = document.getElementById("options");
      optionsDiv.innerHTML = "";

      const shuffled = [...wordList].sort(() => 0.5 - Math.random());
      const choices = shuffled.slice(0, 3);
      correctAnswer = choices[Math.floor(Math.random() * 3)];

      document.getElementById("morseDisplay").innerText = wordToMorse(correctAnswer);

      choices.forEach(word => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerText = word;
        btn.onclick = () => checkAnswer(word);
        optionsDiv.appendChild(btn);
      });
    }

    function checkAnswer(selected) {
      if (selected === correctAnswer) {
        score++;
        document.getElementById("feedback").innerText = "✅ Correct!";
      } else {
        document.getElementById("feedback").innerText = `❌ Wrong! The right answer was ${correctAnswer}`;
      }
      document.getElementById("score").innerText = `Score: ${score}`;
      setTimeout(nextRound, 1500);
    }

    nextRound();