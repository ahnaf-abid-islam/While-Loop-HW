    function showRandomNumbers() {
      let count = 0;
      let text = "";

      while (count < 10) {
        let num = Math.floor(Math.random() * 100);
        text += " The number is : " + num + "<br>";
        count++;
      }

      document.getElementById("output").innerHTML = text;
    }