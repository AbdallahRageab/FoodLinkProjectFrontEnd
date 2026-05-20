let sign_up_btn = document.querySelector(".sign_up_btn");
let restaurant_input = document.querySelectorAll(".restaurant_input");
let charity_input = document.querySelectorAll(".charity_input");
let chose = document.querySelectorAll(".chose .info_chose");
let userRole = localStorage.getItem("userRole") || "restaurant";
let url_signUp;

// add active class from localStorage
chose.forEach((el) => {
  el.classList.remove("active");

  if (el.getAttribute("data-type") === userRole) {
    el.classList.add("active");
  }

  update_form();
});

//  add localstroge user role and remove class active and add class active
chose.forEach((el) => {
  el.addEventListener("click", () => {
    chose.forEach((el) => el.classList.remove("active"));

    el.classList.add("active");

    localStorage.setItem("userRole", el.getAttribute("data-type"));
    update_form();
  });
});

// add and remove class hidden on input charity or restaurant
function update_form() {
  if (localStorage.getItem("userRole") === "restaurant") {
    charity_input.forEach((el) => el.classList.add("hidden"));
    restaurant_input.forEach((el) => el.classList.remove("hidden"));
  } else if (localStorage.getItem("userRole") === "charity") {
    charity_input.forEach((el) => el.classList.remove("hidden"));
    restaurant_input.forEach((el) => el.classList.add("hidden"));
  }
}

function get_url_signUp() {
  return localStorage.getItem("userRole") === "restaurant"
    ? "http://localhost:5080/api/auth/register-business"
    : "http://localhost:5080/api/auth/register-charity";
}

sign_up_btn.addEventListener("click", (e) => {
  e.preventDefault();

  let userData = {
    Name: document.getElementById("full_name").value.trim(),
    Email: document.getElementById("email").value.trim(),
    Password: document.getElementById("password").value,
    Phone: document.getElementById("phone").value.trim(),
    Address: document.getElementById("address").value.trim(),
    ProfileImage: "",
  };

  if (localStorage.getItem("userRole") === "restaurant") {
    userData.BusinessName = document
      .getElementById("business_name")
      .value.trim();
    userData.BusinessType = document
      .getElementById("business_type")
      .value.trim();
  } else {
    userData.OrganizationName = document
      .getElementById("organization_name")
      .value.trim();
    userData.LicenseNumber = document
      .getElementById("License_number")
      .value.trim();
  }

  const formBody = new URLSearchParams(userData).toString();

  fetch(get_url_signUp(), {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formBody,
  })
    .then(async (response) => {
      if (response.ok) {
        alert("Registration successful");
        window.location.href = "login.html";
      } else {
        const errorData = await response.json();
        console.error("تفاصيل خطأ السيرفر:", errorData);
        alert("فشل في التسجيل، راجع البيانات المدخلة.");
      }
    })
    .catch((error) => {
      console.error("خطأ في الاتصال بالسيرفر:", error);
      alert("مشكلة في الاتصال بالسيرفر، تأكد من تشغيل الـ Backend.");
    });
});
