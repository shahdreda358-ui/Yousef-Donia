
const loveText = document.getElementById("loveText");
const nextBtn = document.getElementById("nextBtn");

const text = `بقا تاريخ مميز ليا وجميل  لان خلاص زي ما انتي قولتي كدا  نقدر نقول اهلا بيك ! 
بحبك جدا يحبيبتي ويارب اكون سند ليكي دايما ومصدر امان وفرح ليكي علطول وننسا اي حاجه وحشه حصلت ونعمل ذكريات حلوه ونفتكرها علطول لان هنكون لزقين لبعض❤️ `;
const words = text.trim().split(/\s+/);

let index = 0;

function typeWord() {

    if (index < words.length) {

        loveText.textContent += words[index] + " ";

        index++;

        setTimeout(typeWord, 250);

    } else {

        nextBtn.style.display = "block";

    }
}

typeWord();


nextBtn.addEventListener("click", function () {

    window.location.href = "Photo.html";

});