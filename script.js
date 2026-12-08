
document.addEventListener("DOMContentLoaded", function () {

  const books = [
    {
      id: 1,
      name: "Yangi hayot",
      author: "A. Karimov",
      category: "Badiiy",
      price: 45000,
      cover: "cover-1"
    },
    {
      id: 2,
      name: "Odatlar kuchi",
      author: "J. Clear",
      category: "Biznes",
      price: 68000,
      cover: "cover-2"
    },
    {
      id: 3,
      name: "Buyuk tarix",
      author: "S. Aliyev",
      category: "Tarix",
      price: 52000,
      cover: "cover-3"
    },
    {
      id: 4,
      name: "Ilm olami",
      author: "M. Umarov",
      category: "Ilmiy",
      price: 59000,
      cover: "cover-4"
    },
    {
      id: 5,
      name: "Orzular sari",
      author: "N. Rahimova",
      category: "Badiiy",
      price: 49000,
      cover: "cover-5"
    },
    {
      id: 6,
      name: "Muvaffaqiyat yo‘li",
      author: "D. Brown",
      category: "Biznes",
      price: 72000,
      cover: "cover-6"
    },
    {
      id: 7,
      name: "Ajdodlar merosi",
      author: "O. Xasanov",
      category: "Tarix",
      price: 61000,
      cover: "cover-7"
    },
    {
      id: 8,
      name: "Kichik olim",
      author: "M. Soliyeva",
      category: "Bolalar",
      price: 39000,
      cover: "cover-8"
    },
    {
      id: 9,
      name: "lider bola",
      author: "Y. Akbarjon",
      category: "bolalar",
      price: 55000,
      cover: "cover-9"
    },
    {
      id: 10,
      name: "qur'on kitob",
      author: "!!!!",
      category: "bolalar kattalar ",
      price: "kongildan ciqarib bering",
      cover: "cover-10"
    },
    {
      id: 11,
      name: "hadis kitob",
      author: "bilmayman",
      category: "kattalar ",
      price: 200000,
      cover: "cover-11"
    },
    {
       id: 12,
      name: "mativatsiya",
      author: "Y. Akbarjon",
      category: "bolalar kattalar ",
      price: "500000",
      cover: "cover-12"
    }

  ];

  let cart = [];
  let selectedCategory = "Barchasi";

  const bookGrid = document.getElementById("bookGrid");
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const resultCount = document.getElementById("resultCount");
  const emptyState = document.getElementById("emptyState");

  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  const cartPanel = document.getElementById("cartPanel");
  const cartOverlay = document.getElementById("cartOverlay");
  const toast = document.getElementById("toast");
  const navigation = document.getElementById("navigation");

  const firstTitle = document.querySelector("h1");
  const allBookCards = document.getElementsByClassName("book-card");
  const allParagraphs = document.getElementsByTagName("p");
  const allCategoryButtons = document.querySelectorAll(".category-card");

  console.log(firstTitle.textContent);
  console.log(allBookCards.length);
  console.log(allParagraphs.length);

  function formatPrice(price) {
    return price.toLocaleString("uz-UZ") + " so‘m";
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  function showBooks() {

    let filteredBooks = [];

    for (let i = 0; i < books.length; i++) {

      let book = books[i];

      let searchText = searchInput.value.toLowerCase();

      let matchesSearch =
        book.name.toLowerCase().includes(searchText) ||
        book.author.toLowerCase().includes(searchText);

      let matchesCategory =
        selectedCategory === "Barchasi" ||
        book.category === selectedCategory;

      if (matchesSearch && matchesCategory) {
        filteredBooks.push(book);
      } else {

      }
    }

    if (sortSelect.value === "low") {

      filteredBooks.sort(function (a, b) {
        return a.price - b.price;
      });

    } else if (sortSelect.value === "high") {

      filteredBooks.sort(function (a, b) {
        return b.price - a.price;
      });

    } else if (sortSelect.value === "name") {

      filteredBooks.sort(function (a, b) {
        return a.name.localeCompare(b.name);
      });

    }

    bookGrid.innerHTML = "";

    let index = 0;

    while (index < filteredBooks.length) {

      let book = filteredBooks[index];

      let card = document.createElement("article");

      card.className = "book-card";

      card.innerHTML = `
        <div class="cover ${book.cover}">
          <span>${String(book.id).padStart(2, "0")}</span>
          <b>${book.name}</b>
        </div>

        <div class="book-info">
          <span class="book-category">${book.category}</span>

          <h3>${book.name}</h3>

          <p>Muallif: ${book.author}</p>

          <strong>${formatPrice(book.price)}</strong>

          <button class="add-button" data-id="${book.id}">Savatga qo‘shish +</button></div>`;

      bookGrid.appendChild(card);

      index++;
    }

    resultCount.textContent =
      filteredBooks.length + " ta kitob topildi";

    if (filteredBooks.length === 0) {
      emptyState.hidden = false;
    } else {
      emptyState.hidden = true;
    }
  }

  function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    for (let i = 0; i < cart.length; i++) {

      total = total + cart[i].price * cart[i].quantity;

      count = count + cart[i].quantity;

      let item = document.createElement("div");

      item.className = "cart-item";

      item.innerHTML = `
        <div>
          <strong>${cart[i].name}</strong>
          <small>
            ${cart[i].quantity} dona · ${formatPrice(cart[i].price)}
          </small>
        </div>

        <button class="remove-item" data-id="${cart[i].id}">
          O‘chirish
        </button>
      `;

      cartItems.appendChild(item);
    }

    if (cart.length === 0) {
      cartItems.innerHTML =
        '<p class="cart-empty">Savat hozircha bo‘sh.</p>';
    }

    cartCount.textContent = count;

    cartTotal.textContent = formatPrice(total);
  }

  function addToCart(bookId) {

    let selectedBook = null;

    for (let i = 0; i < books.length; i++) {

      if (books[i].id === bookId) {
        selectedBook = books[i];
      }

    }

    if (selectedBook === null) {

      showToast("Kitob topilmadi.");

    } else {

      let alreadyInCart = false;

      for (let i = 0; i < cart.length; i++) {

        if (cart[i].id === bookId) {

          cart[i].quantity++;

          alreadyInCart = true;

        }

      }

      if (alreadyInCart === false) {

        cart.push({
          id: selectedBook.id,
          name: selectedBook.name,
          price: selectedBook.price,
          quantity: 1
        });

      }

      updateCart();

      showToast(selectedBook.name + " savatga qo‘shildi!");

    }

  }

  function removeFromCart(bookId) {

    let newCart = [];

    for (let i = 0; i < cart.length; i++) {

      if (cart[i].id !== bookId) {
        newCart.push(cart[i]);
      }

    }

    cart = newCart;

    updateCart();

  }

  function openCart() {

    cartPanel.classList.add("open");

    cartOverlay.classList.add("show");

  }

  function closeCart() {

    cartPanel.classList.remove("open");

    cartOverlay.classList.remove("show");

  }

  bookGrid.addEventListener("click", function (event) {

    if (event.target.classList.contains("add-button")) {

      addToCart(Number(event.target.getAttribute("data-id")));

    }

  });

  cartItems.addEventListener("click", function (event) {

    if (event.target.classList.contains("remove-item")) {

      removeFromCart(Number(event.target.getAttribute("data-id")));

    }

  });

  document.getElementById("cartOpen").addEventListener("click", openCart);

  document.getElementById("cartClose").addEventListener("click", closeCart);

  cartOverlay.addEventListener("click", closeCart);

  searchInput.addEventListener("input", showBooks);

  sortSelect.addEventListener("change", showBooks);

  for (let i = 0; i < allCategoryButtons.length; i++) {

    allCategoryButtons[i].addEventListener("click", function () {

      for (let j = 0; j < allCategoryButtons.length; j++) {

        allCategoryButtons[j].classList.remove("active");

      }

      this.classList.add("active");

      selectedCategory = this.getAttribute("data-category");

      showBooks();

    });

    allCategoryButtons[i].addEventListener("mouseover", function () {

      this.style.cursor = "pointer";

    });

    allCategoryButtons[i].addEventListener("mouseout", function () {

      this.style.cursor = "default";

    });

    allCategoryButtons[i].addEventListener("dblclick", function () {

      selectedCategory = "Barchasi";

      for (let j = 0; j < allCategoryButtons.length; j++) {

        allCategoryButtons[j].classList.remove("active");

      }

      allCategoryButtons[0].classList.add("active");

      showBooks();

    });

  }

  const hero = document.querySelector(".hero");

  hero.addEventListener("mouseenter", function () {

    hero.classList.add("hero-hover");

  });

  hero.addEventListener("mouseleave", function () {

    hero.classList.remove("hero-hover");

  });

  searchInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

      showBooks();

    }

  });

  searchInput.addEventListener("keyup", function () {

    resultCount.textContent = "Qidiruv: " + searchInput.value;

  });

  document.getElementById("searchFocus").addEventListener("click", function () {

    searchInput.focus();

    document.getElementById("books").scrollIntoView({
      behavior: "smooth"
    });

  });

  document.getElementById("menuToggle").addEventListener("click", function () {

    navigation.classList.toggle("show");

  });

  navigation.addEventListener("click", function (event) {

    if (event.target.tagName === "A") {

      navigation.classList.remove("show");

    }

  });

  document.getElementById("newsletterForm").addEventListener("submit", function (event) {

    event.preventDefault();

    let email = document.getElementById("emailInput").value;

    if (email !== "") {

      showToast("Obuna bo‘lganingiz uchun rahmat!");

      this.reset();

    } else {

      showToast("Email manzilingizni kiriting.");

    }

  });

  document.getElementById("contactForm").addEventListener("submit", function (event) {

    event.preventDefault();

    let name = document.getElementById("contactName").value;

    let message = document.getElementById("contactMessage").value;

    if (name !== "" && message !== "") {

      showToast("Rahmat, " + name + "! Xabaringiz qabul qilindi.");

      this.reset();

    } else {

      showToast("Iltimos, barcha maydonlarni to‘ldiring.");

    }

  });

  document.getElementById("checkoutButton").addEventListener("click", function () {

    if (cart.length > 0) {

      showToast("Buyurtmangiz qabul qilindi! (Demo)");

      cart = [];

      updateCart();

      closeCart();

    } else {

      showToast("Avval savatga kitob qo‘shing.");

    }

  });
  showBooks();
  updateCart();
});