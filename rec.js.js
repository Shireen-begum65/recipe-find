// ---- Register / Login ----
function registerUser() {
  const user = document.getElementById("username")?.value;
  const pass = document.getElementById("password")?.value;

  if (user && pass) {
    localStorage.setItem("user", user);
    window.location.href = "category.html";
  } else {
    alert("Please enter name/email and password");
  }
}

// ---- Category Page ----
function goToItems() {
  const category = document.getElementById("category")?.value;
  if (category) {
    localStorage.setItem("selectedCategory", category);
    window.location.href = "items.html";
  } else {
    alert("Please select a category");
  }
}

// ---- Items Page: populate checkboxes ---
if (window.location.pathname.includes("items.html")) {
  window.addEventListener("DOMContentLoaded", () => {
    const itemList = {
      snacks: ["Samosa", "Pakora", "Fries"],
      vegan: ["Salad", "Tofu Stir Fry", "Vegan Burger"],
      nonveg: ["Chicken Curry", "Fish Fry", "Mutton Biryani"],
      desserts: ["Cake", "Brownie", "Gulab Jamun"],
      icecreams: ["Vanilla", "Chocolate", "Mango"]
    };

    const category = localStorage.getItem("selectedCate//gory");
   const container = document.getElementById("itemsContainer");
    container.innerHTML = "";

   if (!category || !itemList[category]) {
      container.innerHTML = "<p>No items available.</p>";
      return;
    }

    itemList[category].forEach(item => {
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = item;
      checkbox.value = item;

      const label = document.createElement("label");
      label.htmlFor = item;
      label.innerText = item;

      container.appendChild(checkbox);
      container.appendChild(label);
      container.appendChild(document.createElement("br"));
    });
  });
}

// ---- Confirm Selection ----
function confirmSelection() {
  const selected = [];
  document.querySelectorAll("#itemsContainer input[type='checkbox']:checked").forEach(cb => {
    selected.push(cb.value);
  });

  if (selected.length === 0) {
    alert("Please select at least one item");
    return;
  }
  localStorage.setItem("selectedItems", JSON.stringify(selected));
  window.location.href = "summ.html";
}


// ---- Summary Page: show links to Edamam + AllRecipes ----
/*if (window.location.pathname.includes("summ.html")) {
  window.addEventListener("DOMContentLoaded", () => {
    const items = JSON.parse(localStorage.getItem("selectedItems")) || [];
    const list = document.getElementById("finalList");
    list.innerHTML = "";

    if (items.length === 0) {
      list.innerHTML = "<li>No items selected.</li>";
      return;
    }

    items.forEach(item => {
      const li = document.createElement("li");

      // Item name text
      const itemName = document.createTextNode(item + " — ");

      // Edamam link
      const edamamLink = document.createElement("a");
      edamamLink.href = `https://www.edamam.com/search?q=${encodeURIComponent(item)}`;
      edamamLink.innerText = "Edamam";
      edamamLink.target = "_blank";
      edamamLink.style.marginRight = "15px";

      // AllRecipes link
      const allRecipesLink = document.createElement("a");
      allRecipesLink.href = `https://www.allrecipes.com/search/results/?wt=${encodeURIComponent(item)}`;
      allRecipesLink.innerText = "AllRecipes";
      allRecipesLink.target = "_blank";

      li.appendChild(itemName);
      li.appendChild(edamamLink);
      li.appendChild(allRecipesLink);

      list.appendChild(li);
    });
  });
}*/

// ---- Reset / Home ----
function resetApp() {
  localStorage.clear();
  window.location.href = "index1.html";
}
