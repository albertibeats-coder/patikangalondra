// ----- Data -----
const collectionsData = {
  "Air Force 1": [
    {
      id: 1,
      name: "Nike Air Force 1 '07",
      price: "99,99 EURO",
      image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      name: "Nike Air Force 1 Low",
      price: "109,99 EURO",
      image: "https://images.unsplash.com/photo-1603855140463-4f6080e4190a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      name: "Nike AF1 Triple White",
      price: "119,99 EURO",
      image: "https://images.unsplash.com/photo-1601794066601-846ee644d88a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 4,
      name: "Nike AF1 Black",
      price: "99,99 EURO",
      image: "https://images.unsplash.com/photo-1593665139043-2b5d92c54700?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 5,
      name: "Nike AF1 Gray",
      price: "89,99 EURO",
      image: "https://images.unsplash.com/photo-1604477846499-b65758f9f0da?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 6,
      name: "Nike AF1 Navy",
      price: "109,99 EURO",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 7,
      name: "Nike AF1 Red",
      price: "129,99 EURO",
      image: "https://images.unsplash.com/photo-1619983085100-09f7a80b7730?auto=format&fit=crop&w=600&q=80"
    }
  ],
  "Air Jordan 4": [
    {
      id: 21,
      name: "Air Jordan 4 Retro",
      price: "189,99 EURO",
      image: "https://images.unsplash.com/photo-1581578016128-7afee4f3d8dd?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 22,
      name: "AJ4 White Cement",
      price: "199,99 EURO",
      image: "https://images.unsplash.com/photo-1618453421440-c6400760f2ae?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 23,
      name: "AJ4 Bred",
      price: "199,99 EURO",
      image: "https://images.unsplash.com/photo-1556248421-232a5535db97?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 24,
      name: "AJ4 Fire Red",
      price: "189,99 EURO",
      image: "https://images.unsplash.com/photo-1598300053537-9c4fc9127cd2?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 25,
      name: "AJ4 Taupe Haze",
      price: "199,99 EURO",
      image: "https://images.unsplash.com/photo-1581553220050-b4715d4abbac?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 26,
      name: "AJ4 Green",
      price: "209,99 EURO",
      image: "https://images.unsplash.com/photo-1544236006-89253a0d1f1c?auto=format&fit=crop&w=600&q=80"
    }
  ],
  "Adidas": [
    {
      id: 41,
      name: "Adidas Ultraboost",
      price: "139,99 EURO",
      image: "https://images.unsplash.com/photo-1603005578024-683d8d393a31?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 42,
      name: "Adidas Superstar",
      price: "89,99 EURO",
      image: "https://images.unsplash.com/photo-1574755395177-ee12b548b0f0?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 43,
      name: "Adidas Gazelle",
      price: "99,99 EURO",
      image: "https://images.unsplash.com/photo-1579858557039-ff621fe02517?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 44,
      name: "Adidas NMD",
      price: "129,99 EURO",
      image: "https://images.unsplash.com/photo-1520880867055-1e30d1cb001c?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 45,
      name: "Adidas Forum",
      price: "109,99 EURO",
      image: "https://images.unsplash.com/photo-1604677034410-f1cae795a564?auto=format&fit=crop&w=600&q=80"
    }
  ],
  "Puma": [
    {
      id: 61,
      name: "Puma Suede Classic",
      price: "79,99 EURO",
      image: "https://images.unsplash.com/photo-1612306607775-5d423a5c9426?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 62,
      name: "Puma RS-X",
      price: "109,99 EURO",
      image: "https://images.unsplash.com/photo-1611116429936-7ca10346f271?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 63,
      name: "Puma Clyde",
      price: "99,99 EURO",
      image: "https://images.unsplash.com/photo-1597764698949-b3474a7c9f16?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 64,
      name: "Puma Future Rider",
      price: "89,99 EURO",
      image: "https://images.unsplash.com/photo-1545729669-93ccfa3e1c93?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 65,
      name: "Puma Roma",
      price: "79,99 EURO",
      image: "https://images.unsplash.com/photo-1597415908653-5713245d8374?auto=format&fit=crop&w=600&q=80"
    }
  ]
};

// ----- Globals -----
const collectionsContainer = document.getElementById("collections");
const productModal = document.getElementById("productModal");
const orderModal = document.getElementById("orderModal");
const successModal = document.getElementById("successModal");

let selectedProduct = null;

// ----- Render Collections -----
Object.keys(collectionsData).forEach(categoryName => {
  let index = 0; // carousel position

  // Section markup
  const section = document.createElement("div");
  section.className = "collection";
  section.innerHTML = `
    <h2>${categoryName}</h2>
    <div class="carousel">
      <div class="arrow left">&#8249;</div>
      <div class="products"></div>
      <div class="arrow right">&#8250;</div>
    </div>
  `;

  const productsEl = section.querySelector(".products");
  const arr = collectionsData[categoryName];

  // Render each product card
  arr.forEach(prod => {
    const card = document.createElement("div");
    card.className = "product";
    card.innerHTML = `
      <img src="${prod.image}" alt="${prod.name}">
      <strong>${prod.name}</strong>
      <span>${prod.price}</span>
      <button class="detail-btn">Shiko Detajet</button>
    `;
    // Click to open detail
    card.querySelector(".detail-btn").addEventListener("click", () => openProductDetail(prod));
    productsEl.appendChild(card);
  });

  // Arrows
  section.querySelector(".left").addEventListener("click", () => {
    index = Math.max(index - 1, 0);
    productsEl.style.transform = `translateX(-${index * 20}%)`;
  });
  section.querySelector(".right").addEventListener("click", () => {
    index = Math.min(index + 1, arr.length - 5);
    productsEl.style.transform = `translateX(-${index * 20}%)`;
  });

  collectionsContainer.appendChild(section);
});

// ----- Product Detail -----
function openProductDetail(product) {
  selectedProduct = product;
  document.getElementById("modalImg").src = product.image;
  document.getElementById("modalName").textContent = product.name;
  document.getElementById("modalPrice").textContent = product.price;
  // Reset selects
  document.getElementById("modalSize").value = "";
  document.getElementById("modalColor").value = "";
  productModal.style.display = "flex";
}

document.getElementById("closeProduct").addEventListener("click", () => {
  productModal.style.display = "none";
});

// ----- Order Flow -----
document.getElementById("orderBtn").addEventListener("click", () => {
  // Optionally, validate size/color here
  productModal.style.display = "none";
  orderModal.style.display = "flex";
});

document.getElementById("closeOrder").addEventListener("click", () => {
  orderModal.style.display = "none";
});

document.getElementById("submitOrder").addEventListener("click", () => {
  // For now, no backend—just show success
  orderModal.style.display = "none";
  successModal.style.display = "flex";
  setTimeout(() => {
    successModal.style.display = "none";
  }, 4000);
});

// Close product modal if click outside content
window.addEventListener("click", (e) => {
  if (e.target === productModal) productModal.style.display = "none";
  if (e.target === orderModal) orderModal.style.display = "none";
});
