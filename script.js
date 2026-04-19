const API = "https://crudcrud.com/api/763bef2cf1424abe9409c77ee22c1984/shopBook";

// Load items when page opens otherwise it will show empty list until we perform any action
window.onload = fetchItems;

// GET items
function fetchItems() {
  axios
    .get(API)
    .then((res) => {
      displayItems(res.data);
    })
    .catch((err) => console.log(err));
}

// Displaying items in lists
function displayItems(items) {
  const list = document.getElementById("itemList");
  list.innerHTML = "";

  items.forEach((item, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <div class="name">${index + 1}. ${item.name}</div>
      <p class="desc">${item.desc}</p>
      <div class="numbers">
        <div>Price: ₹${item.price}</div>
        <div>Qty: ${item.qty}</div>
      </div>
      <br>
      <div class="buttons">
        <button onclick="buyItem('${item._id}', ${item.qty}, ${item.price}, '${item.name}', '${item.desc}')" class="buyBtn">Buy 1</button>
        <button onclick="deleteItem('${item._id}')" class="dltBtn">Delete</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// Add item
function addItem() {
  const name = document.getElementById("name").value;
  const desc = document.getElementById("desc").value;
  const price = document.getElementById("price").value;
  const qty = document.getElementById("qty").value;

  if (!name || !qty) {
    alert("Enter name and quantity");
    return;
  }

  const item = { name, desc, price, qty };

  axios
    .post(API, item)
    .then(() => {
      fetchItems();
    })
    .catch((err) => console.log(err));
}

// Buying button and decreases quantity 
function buyItem(id, qty, price, name, desc) {
  if (qty <= 0) {
    alert("Out of stock");
    return;
  }

  const updatedItem = {
    name: name,
    desc: desc,
    price: price,
    qty: qty - 1,
  };

  axios
    .put(`${API}/${id}`, updatedItem)
    .then(() => {
      fetchItems();
    })
    .catch((err) => console.log(err));
}

// Delete item
function deleteItem(id) {
  axios
    .delete(`${API}/${id}`)
    .then(() => {
      fetchItems();
    })
    .catch((err) => console.log(err));
}