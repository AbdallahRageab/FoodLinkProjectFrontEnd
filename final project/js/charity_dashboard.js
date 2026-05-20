console.log("SCRIPT IS RUNNING");

const container = document.querySelector(".donations-container");

async function getAllDonations() {
  try {
    let response = await fetch("http://localhost:5080/api/Donations", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
    });

    let data = await response.json();
    console.log("API DATA:", data);

    let donations = Array.isArray(data) ? data : data.data;

    displayDonations(donations || []);
  } catch (error) {
    console.log("ERROR:", error);
  }
}

getAllDonations();

function displayDonations(data) {
  container.innerHTML = "";

  let html = "";

  data.forEach((donation) => {
    const items = donation.items || [];

    const validItems = items.filter((item) => Number(item.quantity) > 0);

    if (validItems.length === 0) {
      console.log("No valid items for donation:", donation.id);
      return;
    }

    let itemsHtml = "";

    validItems.forEach((item) => {
      itemsHtml += `
        <div class="box-items" data-item-id="${item.id}">
          
          <img src="${item.imageUrl}" alt="" />

          <p class="title">${item.name}</p>

          <span class="Portions">
            You can reserve ${item.quantity} items
          </span>

          <div class="count">
            <span class="positive">+</span>
            <span class="num">0</span>
            <span class="negative">-</span>
          </div>

          <span class="book">Book</span>

        </div>
      `;
    });

    html += `
      <div class="child-donations container" data-donation-id="${donation.id}">
        
        <img src="${donation.imageUrl}" alt="" />

        <div class="right-said">

          <h3 class="title">${donation.title}</h3>

          <p class="des">${donation.description}</p>

          <div class="items">
            ${itemsHtml}
          </div>

        </div>

      </div>
    `;
  });

  container.innerHTML = html;
}

/* ➕ ➖ */
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("positive")) {
    const box = e.target.closest(".box-items");
    const num = box.querySelector(".num");

    let count = Number(num.textContent);

    const maxQuantity = Number(
      box.querySelector(".Portions").textContent.match(/\d+/)?.[0] || 0,
    );

    if (count < maxQuantity) {
      num.textContent = count + 1;
    }
  }

  if (e.target.classList.contains("negative")) {
    const box = e.target.closest(".box-items");
    const num = box.querySelector(".num");

    let count = Number(num.textContent);

    if (count > 0) {
      num.textContent = count - 1;
    }
  }
});

/* BOOKING */
document.addEventListener("click", async (e) => {
  if (e.target.classList.contains("book")) {
    const box = e.target.closest(".box-items");
    const donationBox = e.target.closest(".child-donations");

    let donationId = donationBox.dataset.donationId;
    let itemId = box.dataset.itemId;

    let itemName = box.querySelector(".title").textContent;
    let quantity = Number(box.querySelector(".num").textContent);

    if (quantity <= 0) {
      alert("اختار كمية أكبر من 0");
      return;
    }

    let userData = JSON.parse(localStorage.getItem("userData"));

    let payload = {
      charityId: userData?.id,
      donationId: donationId,
      items: [
        {
          donationItemId: itemId,
          itemName: itemName,
          unit: "a",
          quantity: quantity,
        },
      ],
    };

    try {
      let res = await fetch("http://localhost:5080/api/Reservation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(payload),
      });

      let result = await res.json().catch(() => null);

      if (res.ok) {
        alert("تم الحجز بنجاح 🎉");
        getAllDonations();
      } else {
        alert(result?.message || "حدث خطأ أثناء الحجز");
      }
    } catch (err) {
      console.log(err);
    }
  }
});
