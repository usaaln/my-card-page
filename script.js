// 打字机：h1 已有文字，JS 只做动画，失败也不会空白
(function () {
  var el = document.getElementById("typeTarget");
  if (!el) return;
  var text = el.textContent.trim();
  if (!text) return;

  var i = 0;
  el.textContent = "";
  var timer = setInterval(function () {
    if (i >= text.length) { clearInterval(timer); return; }
    el.textContent += text.charAt(i);
    i++;
  }, 90);
})();

// 联系我
document.getElementById("contactBtn").addEventListener("click", function (e) {
  e.preventDefault();
  alert("邮箱：123456@email.com");
});