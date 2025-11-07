// ScrollMagic 사용
// init controller
const controller = new ScrollMagic.Controller();

const spyEls = document.querySelectorAll(".scroll-spy");
//console.log(spyEls);

spyEls.forEach(function (spyEl, index) {
  // create a scene
  console.log(spyEl, index);
  new ScrollMagic.Scene({
    triggerElement: spyEl, //감시할 장면 추가 및 옵션 지정
    triggerHook: 0.8, // 화면의 50% 지점에서 보여짐 여부 감시 (0~1 지정)\
  })
    .setClassToggle(spyEl, "show") // 요소가 화면에 보이면 show 클래스 추가
    .addTo(controller); // 컨트롤ㄹ에 장면을 할당 (필수!)
});

document.getElementById("copyEmail").addEventListener("click", function (e) {
  e.preventDefault(); // a태그의 기본 이동 막기
  const textToCopy = "gameboy960501@gmail.com"; // 복사할 텍스트
  const tooltipChange = document.getElementsByClassName("tooltip3")[0];
  navigator.clipboard
    .writeText(textToCopy)
    .then(() => {
      tooltipChange.setAttribute("data-tooltip", "복사 완료!");
      setTimeout(() => {
        tooltipChange.setAttribute("data-tooltip", "메일 주소 복사");
      }, 3000);
    })
    .catch((err) => {
      console.error("복사 실패:", err);
    });
});

const swiper = new Swiper(".about .swiper", {
  // 슬라이드 옵션 지정
  direction: "horizontal",
  loop: true, //반복 재생 여부 1->2->3 -> 다시 1
  /*autoplay: {
    // 자동 재생 여부
    delay: 5000, // 슬라이드가 5초마다 바뀜 
  }, */
  // 페이지네이션 옵션
  pagination: {
    el: ".about .swiper-pagination",
    clickable: true, // 사용자의 페이지네이션 요소 제어 가능 여부
  },

  // 이전/다음 슬라이드 버튼 옵션
  navigation: {
    nextEl: ".about .swiper-button-next",
    prevEl: ".about .swiper-button-prev",
  },
});

const headerShadow = document.querySelector("header");
const headerAbout = document.querySelectorAll("header nav ul li a")[0];
const headerSkill = document.querySelectorAll("header nav ul li a")[1];
const headerProject = document.querySelectorAll("header nav ul li a")[2];
const headerContact = document.querySelectorAll("header nav ul li a")[3];
window.addEventListener("scroll", function (event) {
  console.log(window.scrollY);
  // Quiz: 페이지 스크롤 위치가 500 px 을 넘으면 요소를 보이고, 넘지 않으면 숨기기
  const scrollY = window.scrollY;
  if (scrollY <= 420) {
    headerShadow.style.boxShadow = "0 12px 30px #6b6960";
    headerAbout.style.color = "#fff";
    headerSkill.style.color = "#fff";
    headerProject.style.color = "#fff";
    headerContact.style.color = "#fff";
  } else if (scrollY <= 1402) {
    headerShadow.style.boxShadow = "0 12px 30px #b2b3f7";
    headerAbout.style.color = "#b2b3f7";
    headerSkill.style.color = "#fff";
    headerProject.style.color = "#fff";
    headerContact.style.color = "#fff";
  } else if (scrollY <= 2400) {
    headerShadow.style.boxShadow = "0 12px 30px #ffc6c6";
    headerAbout.style.color = "#fff";
    headerSkill.style.color = "#ffc6c6";
    headerProject.style.color = "#fff";
    headerContact.style.color = "#fff";
  } else if (scrollY <= 4000) {
    headerShadow.style.boxShadow = "0 12px 30px #fff1cb";
    headerAbout.style.color = "#fff";
    headerSkill.style.color = "#fff";
    headerProject.style.color = "#fff1cb";
    headerContact.style.color = "#fff";
  }
});

function openCity(evt, cityName) {
  // Declare all variables
  var i, tabcontent, tablinks;

  // Get all elements with class="tabcontent" and hide them
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  // Get all elements with class="tablinks" and remove the class "active"
  tablinks = document.getElementsByClassName("tablinks");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  }

  // Show the current tab, and add an "active" class to the button that opened the tab
  document.getElementById(cityName).style.display = "block";
  evt.currentTarget.className += " active";
}

// 모바일용 메뉴

const hamburgerBtn = document.querySelector(".btn-hamburger");
const navEl = document.querySelector("header nav");
const navLinks = document.querySelectorAll("header nav a");

hamburgerBtn.addEventListener("click", function () {
  /* if (navEl.classList.contains("active")) {
    navEl.classList.remove("active");
  } else {
    navEl.classList.add("active");
  } */
  navEl.classList.toggle("active");
});
navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    navEl.classList.remove("active");
  });
});
