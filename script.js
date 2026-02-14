let sentences = [
    "JavaScript is a powerful programming language",
    "Practice makes a man perfect",
    "Typing speed improves with practice",
    "Coding is fun and creative",
    "Consistency is the key to success"
];

let startTime, endTime;

function startTest() {

    let randomIndex = Math.floor(Math.random() * sentences.length);

    let randomSentence = sentences[randomIndex];

    document.getElementById("sentence").innerText = randomSentence;

    document.getElementById("input").value = "";

    startTime = new Date().getTime();

}

document.getElementById("input").addEventListener("input", function() {

    let inputText = this.value;

    let sentenceText = document.getElementById("sentence").innerText;

    if(inputText === sentenceText) {

        endTime = new Date().getTime();

        let totalTime = (endTime - startTime) / 1000;

        let words = sentenceText.split(" ").length;

        let wpm = Math.round((words / totalTime) * 60);

        document.getElementById("result").innerText =
        "Time: " + totalTime + " sec | WPM: " + wpm;

    }

});
