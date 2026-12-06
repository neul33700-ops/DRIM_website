// DR!M 홈페이지 - 8~11주차 강의 내용 활용

// 1. 다크모드 (10주차: 클래스 붙였다 떼기)
const darkBtn = document.querySelector("#darkBtn");
let dark = false;
if (darkBtn) {
  darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    dark = !dark;
    if (dark) {
      darkBtn.textContent = "☀ 라이트모드";
    } else {
      darkBtn.textContent = "🌙 다크모드";
    }
  });
}

// 2. 찬양 검색 (8~9주차: 반복문, 조건문 / 11주차: 여러 요소)
const search = document.querySelector("#search");
const searchBtn = document.querySelector("#searchBtn");
const searchResult = document.querySelector("#searchResult");
const songs = document.querySelectorAll(".song");
const titles = document.querySelectorAll(".songTitle");

// 글자를 하나씩 비교하여 제목에 검색어가 있는지 확인
function matchTitle(title, word) {
  for (let i = 0; i <= title.length - word.length; i++) {
    let same = true;
    for (let j = 0; j < word.length; j++) {
      if (title[i + j] !== word[j]) {
        same = false;
      }
    }
    if (same) {
      return true;
    }
  }
  return false;
}

function searchSongs() {
  let count = 0;
  for (let i = 0; i < songs.length; i++) {
    if (matchTitle(titles[i].textContent, search.value)) {
      songs[i].style.display = "";
      count = count + 1;
    } else {
      songs[i].style.display = "none";
    }
  }
  if (count === 0) {
    searchResult.textContent = "검색 결과가 없습니다.";
  } else {
    searchResult.textContent = count + "곡을 찾았습니다.";
  }
}

// 모음집 페이지에서만 검색 이벤트 실행
if (search) {
  searchBtn.addEventListener("click", searchSongs);
  search.addEventListener("input", searchSongs);
}

// 3. 악보별 좋아요 (10주차: 좋아요 / 11주차: 여러 요소)
const likeBtns = document.querySelectorAll(".likeBtn");
const likeCounts = document.querySelectorAll(".likeCount");
for (let i = 0; i < likeBtns.length; i++) {
  let likes = 0;
  likeBtns[i].addEventListener("click", () => {
    likes = likes + 1;
    likeCounts[i].textContent = likes;
    likeBtns[i].textContent = "♥ 좋아요";
  });
}

// 4. 동방 건의사항 (10~11주차: 입력값과 글자 바꾸기)
const suggestion = document.querySelector("#suggestion");
const suggestionBtn = document.querySelector("#suggestionBtn");
const suggestionPreview = document.querySelector("#suggestionPreview");
const suggestionList = document.querySelector("#suggestionList");
let suggestionCount = 0;
if (suggestion) {
  suggestionList.style.whiteSpace = "pre-wrap";
  suggestion.addEventListener("input", () => {
    suggestionPreview.textContent = suggestion.value;
  });
  suggestionBtn.addEventListener("click", () => {
    if (suggestion.value === "") {
      alert("건의사항을 입력해 주세요.");
    } else {
      suggestionCount = suggestionCount + 1;
      suggestionList.textContent = suggestionList.textContent + suggestionCount + ". " + suggestion.value + "\n";
      suggestion.value = "";
      suggestionPreview.textContent = "등록되었습니다.";
    }
  });
}

// 5. 찬양 추천하기 (10~11주차: 입력값과 글자 바꾸기)
const recommend = document.querySelector("#recommend");
const recommendBtn = document.querySelector("#recommendBtn");
const recommendPreview = document.querySelector("#recommendPreview");
const recommendList = document.querySelector("#recommendList");
let recommendCount = 0;
if (recommend) {
  recommendList.style.whiteSpace = "pre-wrap";
  recommend.addEventListener("input", () => {
    recommendPreview.textContent = recommend.value;
  });
  recommendBtn.addEventListener("click", () => {
    if (recommend.value === "") {
      alert("추천 찬양을 입력해 주세요.");
    } else {
      recommendCount = recommendCount + 1;
      recommendList.textContent = recommendList.textContent + recommendCount + ". " + recommend.value + "\n";
      recommend.value = "";
      recommendPreview.textContent = "등록되었습니다.";
    }
  });}