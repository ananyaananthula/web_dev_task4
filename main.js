// ---------------- To-Do App ----------------
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const taskList = document.getElementById("taskList");
  if (taskList) {
    taskList.innerHTML = "";
    tasks.forEach((task, i) => {
      let li = document.createElement("li");
      li.textContent = task;
      let btn = document.createElement("button");
      btn.textContent = "X";
      btn.onclick = () => removeTask(i);
      li.appendChild(btn);
      taskList.appendChild(li);
    });
  }
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value.trim()) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(input.value.trim());
    localStorage.setItem("tasks", JSON.stringify(tasks));
    input.value = "";
    loadTasks();
  }
}

function removeTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

// ---------------- Product Listing ----------------
const products = [
  { name: "Laptop", category: "electronics", price: 600, rating: 4.5 },
  { name: "Phone", category: "electronics", price: 300, rating: 4.8 },
  { name: "Headphones", category: "electronics", price: 80, rating: 4.2 },
  { name: "Smartwatch", category: "electronics", price: 150, rating: 4.4 },

  { name: "Shirt", category: "clothing", price: 20, rating: 4.0 },
  { name: "Jeans", category: "clothing", price: 40, rating: 3.9 },
  { name: "Jacket", category: "clothing", price: 70, rating: 4.3 },
  { name: "Shoes", category: "clothing", price: 50, rating: 4.1 },

  { name: "Book - JavaScript Basics", category: "books", price: 15, rating: 4.6 },
  { name: "Book - CSS Design", category: "books", price: 18, rating: 4.7 },
  { name: "Notebook", category: "books", price: 5, rating: 3.8 },
  { name: "Novel - Fiction", category: "books", price: 12, rating: 4.2 }
];

function displayProducts(items) {
  const list = document.getElementById("productList");
  if (!list) return;
  list.innerHTML = "";
  items.forEach(p => {
    const div = document.createElement("div");
    div.className = "product-card";
    div.innerHTML = `<strong>${p.name}</strong><br>
      Category: ${p.category}<br>
      Price: $${p.price}<br>
      Rating: ⭐${p.rating}`;
    list.appendChild(div);
  });
}

function filterProducts() {
  const category = document.getElementById("categoryFilter").value;
  let filtered = category === "all" ? products : products.filter(p => p.category === category);
  displayProducts(filtered);
}

function sortProducts() {
  const option = document.getElementById("sortOption").value;
  let sorted = [...products];
  if (option === "price") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (option === "rating") {
    sorted.sort((a, b) => b.rating - a.rating);
  }
  displayProducts(sorted);
}

// ---------------- Page Init ----------------
window.onload = function() {
  loadTasks();
  displayProducts(products);
};
