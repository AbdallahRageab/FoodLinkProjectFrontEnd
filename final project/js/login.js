let btn_login = document.querySelector(".Login_btn");
btn_login.addEventListener("click", (e) => {
  e.preventDefault();

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let user = {
    Email: email,
    Password: password,
  };

  fetch("http://localhost:5080/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(user),
  })
    .then(async (response) => {
      // لو الرد مش 200 (مثلاً 401 أو 400)
      if (!response.ok) {
        const errorData = await response.json();
        console.error("تفاصيل الخطأ من السيرفر:", errorData);
        throw new Error("بيانات الدخول غير صحيحة");
      }
      return response.json();
    })
    .then((result) => {
      localStorage.setItem("userData", JSON.stringify(result));

      if (result.token) {
        localStorage.setItem("token", result.token);
      }

      if (JSON.parse(localStorage.getItem("userData")).role === "Business") {
        window.location.href = `../html/restaurant_dashboard.html`;
      } else if (
        JSON.parse(localStorage.getItem("userData")).role === "Charity"
      ) {
        window.location.href = `../html/charity_dashboard.html`;
      } else {
        alert("المستخدم غير معروف");
      }
    })
    .catch((error) => {
      console.error("خطأ:", error);
      alert(error.message);
    });
});
