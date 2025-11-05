// ====================
// loading
// ====================
window.addEventListener("load", function () {
  const loading = document.getElementById("loading");
  setTimeout(() => {
    loading.style.transition = "opacity 1s ease";
    loading.style.opacity = 0;
    setTimeout(() => {
      loading.style.display = "none";
    }, 1000); // ← フェード時間と同じ
  }, 1000); // ← 待機時間（好みで調整）
});

// ====================
// locomotive
// ====================
// ▼ locomotive-scroll 初期化スクリプト ▼
document.addEventListener("DOMContentLoaded", function () {
  const scroll = new LocomotiveScroll({
    el: document.querySelector("[data-scroll-container]"),
    smooth: true,
    direction: "horizontal",
    smartphone: {
      smooth: true,
      direction: "horizontal"
    },
    tablet: {
      smooth: true,
      direction: "horizontal"
    }
  });

  window.addEventListener("resize", () => {
    scroll.update();
  });
});


// ====================
// hamburger
// ====================
//ハンバーガーメニュー
// スマホハンバーガーメニュー ナビゲーションクリックでも消える
$(".hamburger").click(function () {
  $("#footer").fadeToggle();
  $(".hamburger").toggleClass("open");
});


// フェードインテスト1
$(function(){  
  $('.inview1').on('inview', function(event, isInView){
    if (isInView) {
        $(this).addClass('show');
    }else{
        $(this).removeClass('show');
    }
  });
});

//ローディング画面テスト1
// window.onload = function () {
//   const spinner = document.getElementById("loading");
//   spinner.classList.add("loaded");
// };