const createElements = (arr) => {
  const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
  return htmlElements.join(" ");
};

const pronounceWord = (word) => {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN";
  window.speechSynthesis.speak(utterance);
};

const manageSpinner = (status) => {
  if (status == true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
  } else {
    document.getElementById("spinner").classList.add("hidden");
    document.getElementById("word-container").classList.remove("hidden");
  }
};

const loadLesson = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => displayLesson(json.data));
};

const removeActive = () => {
  const lessonButtons = document.querySelectorAll(".lesson-btn");
  lessonButtons.forEach((btn) => btn.classList.remove("active"));
  // console.log(lessonButtons);
};

// word dekhar function
const loadLevelWord = (id) => {
  manageSpinner(true);
  const ulr = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(ulr)
    .then((res) => res.json())
    .then((data) => {
      removeActive(); //removed all active class
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      displayLevelWord(data.data);
      clickBtn.classList.add("active"); //add active class
    });
};

const loadWordDetail = async (id) => {
  const ulr = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(ulr);
  const details = await res.json();
  displayWordDetails(details.data);
};

// display te show kora
const displayWordDetails = (word) => {
  const detailsBox = document.getElementById("details-container");
  detailsBox.innerHTML = ` <div class="space-y-5">
         <div>
          <h2 class="text-xl font-bold">${word.word}
         (<i class="fa-solid fa-microphone"></i> : ${word.pronunciation})
          </h2>
         </div>
          <div>
            <p class="font-bold">Meaning</p>
            <p class="font-bangla">${word.meaning}</p>
          </div>
          <div>
            <h3 class="font-bold">Example</h3>
            <p>${word.sentence}</p>
          </div>
          <div class="">
            <p class="font-bangla font-bold">সমার্থক শব্দ গুলো</p>
            <div>${createElements(word.synonyms)}</div>
          </div>
          </div>  
          
          `;
  document.getElementById("word_modal").showModal();
};

const displayLevelWord = (words) => {
  // 1.get the container & empty the Element
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";
  if (words.length == 0) {
    // alert("no word detected")
    wordContainer.innerHTML = `
      <div  class="space-y-6 col-span-full">
       <img class="mx-auto" src="./assets/alert-error.png" alt="">
        <p class="font-bangla text-gray-400 font-semibold">
          এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
        </p>
        <h2 class="font-bangla to-gray-500 font-bold text-4xl">
          নেক্সট Lesson এ যান।
        </h2>
      </div>
     
     `;
    manageSpinner(false);

    return;
  }
  // 2.get into every lesson
  words.forEach((word) => {
    // 3.createElement "div"
    const card = document.createElement("div");
    card.innerHTML = `
    <div class=" bg-white rounded-lg p-7 m-6 space-y-7">
     <h2 class="font-semibold text-2xl">${
       word.word ? word.word : "কোন শব্দ পাওয়া যায়নি"
     }</h2>
     <p>Meaning /Pronunciation</p>
     <div class="font-bangla text-2xl font-bold">"${
       word.meaning ? word.meaning : "শব্দার্থ পাওয়া যায়নি"
     }/ ${
      word.pronunciation ? word.pronunciation : "pronunciation পাওয়া যায়নি"
    }"</div>
      
     <div class="flex justify-between items-center">
      <button onclick="loadWordDetail(${word.id})"
      class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
      <i class="fa-solid fa-circle-info"></i></button>
    <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
    <i class="fa-solid fa-volume-high"></i></button>
     </div>
    </div>
    
    `;
    // 4.append() into the container
    wordContainer.append(card);
  });

  manageSpinner(false);
};

const displayLesson = (lessons) => {
  // 1.get the container & empty the Element
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";
  // 2.get into every lesson
  for (let lesson of lessons) {
    // 3.create an Element
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
 <button id="lesson-btn-${lesson.level_no}" 
 onclick="loadLevelWord(${lesson.level_no})" 
 class="btn btn-outline btn-primary lesson-btn">
 <i class="fa-solid fa-book-open"></i> Lesson -${lesson.level_no}</button>
`;

    // 4.append into container
    levelContainer.append(btnDiv);
  }
};

loadLesson();

// searchValue
document.getElementById("btn-search").addEventListener("click", () => {
  removeActive();
  const input = document.getElementById("input-search");
  const searchValue = input.value.trim().toLowerCase();

  fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res) => res.json())
    .then((data) => {
      const allWords = data.data;
      const filterWords = allWords.filter((word) =>
        word.word.toLowerCase().includes(searchValue)
      );

      displayLevelWord(filterWords);
    });
});
