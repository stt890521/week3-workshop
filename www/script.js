$(document).ready(function () {
  $('#loginForm').submit(function (e) {
    e.preventDefault(); // 防止表單預設送出行為

    const email = $('#email').val();
    const password = $('#password').val();

    $.post('/api/login', { email, password }, function (data) {
      if (data.valid) {
        // 登入成功，轉跳到帳戶頁面
        $('#errormsg').removeClass('showmessage').addClass('hidemessage');
        window.location.href = '/account';
      } else {
        // 登入失敗，顯示錯誤訊息
        $('#errormsg').removeClass('hidemessage').addClass('showmessage');
      }
    });
  });
});
