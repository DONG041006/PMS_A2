"use strict";
// ------------------------------
// 数据存储
// ------------------------------
let inventory = [];
const appDiv = document.getElementById('app');
// ------------------------------
// 渲染主界面
// ------------------------------
function renderUI() {
    appDiv.innerHTML = `
    <h3>Add New Item</h3>
    <input id="itemId" placeholder="Item ID (unique)" required>
    <input id="itemName" placeholder="Item Name" required>
    <select id="category">
      <option>Electronics</option>
      <option>Furniture</option>
      <option>Clothing</option>
      <option>Tools</option>
      <option>Miscellaneous</option>
    </select>
    <input type="number" id="quantity" placeholder="Quantity" required>
    <input type="number" id="price" placeholder="Price" required>
    <input id="supplier" placeholder="Supplier Name" required>
    <select id="stockStatus">
      <option>In Stock</option>
      <option>Low Stock</option>
      <option>Out of Stock</option>
    </select>
    <label>Popular Item?</label>
    <input type="checkbox" id="isPopular">
    <input id="comment" placeholder="Comment (optional)">
    <button onclick="addItem()">Add Item</button>
    <hr>
    <input id="searchName" placeholder="Search by Name" oninput="searchItem()">
    <button onclick="showAll()">Show All Items</button>
    <button onclick="showPopular()">Show Popular Items</button>
    <hr>
    <div id="list"></div>
  `;
    showAll();
}
// ------------------------------
// 添加商品（验证+唯一ID）
// ------------------------------
function addItem() {
    const itemId = document.getElementById('itemId').value.trim();
    const itemName = document.getElementById('itemName').value.trim();
    const category = document.getElementById('category').value;
    const quantity = Number(document.getElementById('quantity').value);
    const price = Number(document.getElementById('price').value);
    const supplierName = document.getElementById('supplier').value.trim();
    const stockStatus = document.getElementById('stockStatus').value;
    const isPopular = document.getElementById('isPopular').checked;
    const comment = document.getElementById('comment').value.trim();
    // 验证
    if (!itemId || !itemName || !supplierName || isNaN(quantity) || isNaN(price) || quantity < 0 || price < 0) {
        appDiv.innerHTML += `<p style="color:red">Please fill all required fields correctly.</p>`;
        return;
    }
    if (inventory.some(i => i.itemId === itemId)) {
        appDiv.innerHTML += `<p style="color:red">Item ID already exists!</p>`;
        return;
    }
    const newItem = {
        itemId, itemName, category, quantity, price, supplierName, stockStatus, isPopular, comment
    };
    inventory.push(newItem);
    renderUI();
}
// ------------------------------
// 删除商品（确认）
// ------------------------------
function deleteItemByName(name) {
    if (!confirm('Confirm delete?'))
        return;
    inventory = inventory.filter(i => i.itemName !== name);
    showAll();
}
// ------------------------------
// 搜索
// ------------------------------
function searchItem() {
    const keyword = document.getElementById('searchName').value.toLowerCase();
    const filtered = inventory.filter(i => i.itemName.toLowerCase().includes(keyword));
    renderList(filtered);
}
// ------------------------------
// 显示全部
// ------------------------------
function showAll() {
    renderList(inventory);
}
// ------------------------------
// 显示热门
// ------------------------------
function showPopular() {
    const popular = inventory.filter(i => i.isPopular);
    renderList(popular);
}
// ------------------------------
// 渲染列表
// ------------------------------
function renderList(items) {
    const listDiv = document.getElementById('list');
    if (items.length === 0) {
        listDiv.innerHTML = `<p>No items.</p>`;
        return;
    }
    listDiv.innerHTML = items.map(item => `
    <div class="item-card">
      <h4>${item.itemName} (ID: ${item.itemId})</h4>
      <p>Category: ${item.category}</p>
      <p>Qty: ${item.itemId} | Price: $${item.price}</p>
      <p>Supplier: ${item.supplierName}</p>
      <p>Status: ${item.stockStatus}</p>
      <p>Popular: ${item.isPopular ? 'YES' : 'NO'}</p>
      <p>Comment: ${item.comment || '-'}</p>
      <button onclick="deleteItemByName('${item.itemName}')">Delete</button>
    </div>
  `).join('');
}
// 启动
renderUI();
