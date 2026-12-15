// ===== jQuery features for the website =====
$(document).ready(function () {

  // 1. Highlight the current page in the navbar
  var page = window.location.pathname.split("/").pop() || "index.html";
  $("nav ul li a").each(function () {
    if ($(this).attr("href") === page) {
      $(this).addClass("active");
    }
  });

  // 2. Fade in cards one by one
  $(".card").hide().each(function (i) {
    $(this).delay(150 * i).fadeIn(500);
  });

  // 3. Click a section heading to show / hide its content (Resume page)
  $(".card h2").click(function () {
    $(this).nextAll().slideToggle(300);
    var t = $(this).find(".toggle");
    t.text(t.text() === "−" ? "+" : "−");
  });

  // 4. Back-to-top button
  $(window).scroll(function () {
    if ($(this).scrollTop() > 200) $("#topBtn").fadeIn();
    else $("#topBtn").fadeOut();
  });
  $("#topBtn").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 500);
  });

  // 5. Print / Save as PDF button
  $("#printBtn").click(function (e) {
    e.preventDefault();
    window.print();
  });

  // 6. Show current year in footer
  $("#year").text(new Date().getFullYear());
});
