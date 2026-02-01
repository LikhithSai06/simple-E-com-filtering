const products = [
  { name: "Laptop", price: 55000, rating: 4.5, category: "electronics" },
  { name: "Phone", price: 30000, rating: 4.2, category: "electronics" },
  { name: "Headphones", price: 2000, rating: 4.0, category: "electronics" },
  { name: "Smart Watch", price: 7000, rating: 4.1, category: "electronics" },
  { name: "Camera", price: 40000, rating: 4.6, category: "electronics" },
  { name: "T-Shirt", price: 800, rating: 3.9, category: "clothing" },
  { name: "Jeans", price: 1500, rating: 4.1, category: "clothing" },
  { name: "Jacket", price: 2500, rating: 4.3, category: "clothing" },
  { name: "Shoes", price: 3000, rating: 4.4, category: "clothing" },
  { name: "Cap", price: 500, rating: 3.8, category: "clothing" },
  { name: "Novel", price: 400, rating: 4.2, category: "books" },
  { name: "Textbook", price: 1200, rating: 4.5, category: "books" },
  { name: "Comics", price: 300, rating: 4.0, category: "books" },
  { name: "Notebook", price: 200, rating: 3.9, category: "books" },
  { name: "Magazine", price: 150, rating: 3.7, category: "books" },
  { name: "Backpack", price: 1800, rating: 4.2, category: "clothing" },
  { name: "Keyboard", price: 2500, rating: 4.3, category: "electronics" },
  { name: "Mouse", price: 1200, rating: 4.1, category: "electronics" },
  { name: "Pen Set", price: 300, rating: 3.8, category: "books" },
  { name: "Diary", price: 500, rating: 4.0, category: "books" }
]

const tableBody = document.getElementById("tableBody")
const filter = document.getElementById("filter")

function showProducts(list) {
  tableBody.innerHTML = ""

  list.forEach(p => {
    const row = `<tr>
      <td>${p.name}</td>
      <td>${p.price}</td>
      <td>${p.rating}</td>
      <td>${p.category}</td>
    </tr>`
    tableBody.innerHTML += row
  })
}

filter.addEventListener("change", () => {
  let value = filter.value
  let list = [...products]

  if (value === "price-asc") list.sort((a, b) => a.price - b.price)
  else if (value === "price-desc") list.sort((a, b) => b.price - a.price)
  else if (value === "name-asc") list.sort((a, b) => a.name.localeCompare(b.name))
  else if (value === "name-desc") list.sort((a, b) => b.name.localeCompare(a.name))
  else if (value === "rating-desc") list.sort((a, b) => b.rating - a.rating)
  else if (value.startsWith("cat-")) {
    let cat = value.split("-")[1]
    list = list.filter(p => p.category === cat)
  }

  showProducts(list)
})

showProducts(products)
