let userData = JSON.parse(localStorage.getItem("userData"));
document.querySelector(".title_left_section").textContent = userData.name;

let btnAddFood = document.querySelector(".buttonAddNewFood");

btnAddFood.addEventListener("click", (e) => {
  e.preventDefault();

  let userData = JSON.parse(localStorage.getItem("userData"));
  if (!userData) {
    console.error("No user data found in localStorage");
    return;
  }

  let token = localStorage.getItem("token");
  let name = document.getElementById("name").value;
  let description = document.getElementById("description").value;
  let img = document.getElementById("img").files[0];
  let expiryDate = document.getElementById("expiryDate").value;

  let formData = new FormData();
  formData.append("title", name);
  formData.append("description", description);
  formData.append("expiryDate", expiryDate);
  formData.append("image", img);

  console.log("Sending data...");

  fetch("http://localhost:5080/api/Donations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  })
    .then((res) => {
      console.log("Response status:", res.status);
      console.log(res.json());

      return res.json();
    })
    .then((data) => {
      console.log("Success Data:", data);
      alert("تمت الإضافة بنجاح!");
    })
    .catch((err) => {
      console.error("Fetch Error:", err);
    });
});

function getDonations() {
  let token = localStorage.getItem("token");

  fetch("http://localhost:5080/api/donations/my", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  })
    .then((res) => {
      if (!res.ok) {
        throw new Error("حدث خطأ في جلب البيانات");
      }
      return res.json();
    })
    .then((data) => {
      console.log("Donations List:", data);

      displayDonations(data);
    })
    .catch((err) => console.error("Error:", err));
}

document.addEventListener("DOMContentLoaded", getDonations);

const formAddNewItems = document.querySelector(".formAddNewItems");
const body = document.querySelector("body");

function displayDonations(data) {
  const listedFoodContainer = document.querySelector(
    ".listedFood .container > div",
  );

  if (!listedFoodContainer) return;

  listedFoodContainer.innerHTML = "";

  data.forEach((el) => {
    let itemsHtml = "";
    el.items.forEach((item) => {
      itemsHtml += `
      <div class="item">
      <img src="${item.imageUrl}" alt="item" style="width:40px; height:40px; border-radius:50%; margin-right:5px;" />
      <h4 class="titleItem" >${item.name}</h4>
      <span class="quantity">Quantity ${item.quantity}</span>
      </div>
      `;
    });
    listedFoodContainer.innerHTML += `
        <div class="boxListedFood">
          <div class="containerBoxFoodList">
            <div class="info">
              <img src="../images/macdonaldImg.jpg" alt="food" />
              <div>
                <h3 class="titleInfo">${el.title}</h3>
                <p class="des">${el.description}</p>
                <span class="numPortions">${el.items.length} Portions</span>
               <div class="containerItems">
                
                ${itemsHtml}
               
               </div>
              </div>
            </div>
            <div class="statusMenu">
              <span class="statusAvailable">Available</span>
              <span class="menuFoodList">
                <i class="fa-solid fa-ellipsis-vertical"></i>
              </span>
            </div>

            <ul class="orginMenuListedFood hiddenMenu">
              <li class="addNewItemBtn" id="${el.id}">Add New Items</li>
              <li class="deleteBtn">Delete donations</li>
            </ul>
          </div>
        </div>
    `;
  });
}

document.body.addEventListener("click", (e) => {
  if (e.target.classList[0] === "addNewItemBtn") {
    localStorage.setItem("idItem", e.target.id);
  }
});

let btnAddItems = document.querySelector(".btnAddItems");

btnAddItems.addEventListener("click", async () => {
  let nameItems = document.getElementById("nameItems").value;
  let quantity = document.getElementById("quantity").value;
  let unit = document.getElementById("unit").value;
  let img = document.getElementById("imgItems").files[0];

  let formData = new FormData();

  formData.append("Name", nameItems);
  formData.append("Quantity", quantity);
  formData.append("Unit", unit);
  formData.append("Image", img);

  try {
    let response = await fetch(
      `http://localhost:5080/api/Donations/${localStorage.getItem("idItem")}/items`,
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },

        body: formData,
      },
    );

    let data = {};

    try {
      data = await response.json();
    } catch {
      data = {};
    }

    console.log(data);

    if (response.ok) {
      alert("تمت الإضافة بنجاح");
    } else {
      alert(data.message || "Unauthorized");
    }
  } catch (error) {
    console.log(error);
  }
});

document.addEventListener("click", (e) => {
  const menuBtn = e.target.closest(".menuFoodList");
  if (menuBtn) {
    const parent = menuBtn.closest(".containerBoxFoodList");
    const menu = parent.querySelector(".orginMenuListedFood");

    document.querySelectorAll(".orginMenuListedFood").forEach((m) => {
      if (m !== menu) m.classList.add("hiddenMenu");
    });

    menu.classList.toggle("hiddenMenu");
    return;
  }

  if (e.target.classList.contains("addNewItemBtn")) {
    if (formAddNewItems) {
      formAddNewItems.style.display = "flex";
      body.classList.add("hiddenBody");

      const openMenu = e.target.closest(".orginMenuListedFood");
      if (openMenu) openMenu.classList.add("hiddenMenu");
    }
  }

  if (e.target.closest(".closeformAddNewItem")) {
    if (formAddNewItems) {
      formAddNewItems.style.display = "none";
      body.classList.remove("hiddenBody");
    }
  }

  if (
    !e.target.closest(".menuFoodList") &&
    !e.target.closest(".orginMenuListedFood")
  ) {
    document
      .querySelectorAll(".orginMenuListedFood")
      .forEach((m) => m.classList.add("hiddenMenu"));
  }
});
