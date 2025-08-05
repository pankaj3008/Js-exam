let product = [
    {
        img: "Shirt-men.png",
        name: "Shirt",
        catagory: "Men's",
        price: "800",
        no: Math.round(Math.random() * 100000),
    },
    {
        img: "jeans-women.jpg",
        name: "Jeans",
        catagory: "Women's",
        price: "1200",
        no: Math.round(Math.random() * 100000),
    },
    {
        img: "shoe-men.jpg",
        name: "Shoes",
        catagory: "Men's",
        price: "1000",
        no: Math.round(Math.random() * 100000),
    },
    {
        img: "tshirt-women.jpg",
        name: "T-Shirt",
        catagory: "Women's",
        price: "700",
        no: Math.round(Math.random() * 100000),
    },
];

if (!localStorage.getItem('product')) {
    localStorage.setItem('product', JSON.stringify(product));
}

function addProduct() {
    let name = document.getElementById('name').value.trim();
    let catagory = document.getElementById('catagory').value;
    let price = document.getElementById('price').value.trim();
    let imgInput = document.getElementById('img');
    let imgname = imgInput.files.length > 0 ? imgInput.files[0].name : null;
    let editno = document.getElementById('editno').value;

    if (!name || !price) {
        alert("Product name and price are required.");
        return;
    }

    let productList = JSON.parse(localStorage.getItem('product')) || [];

    if (editno) {
        for (let i = 0; i < productList.length; i++) {
            if (productList[i]['no'] == editno) {
                productList[i]['name'] = name;
                productList[i]['catagory'] = catagory;
                productList[i]['price'] = price;
                if (imgname) {
                    productList[i]['img'] = imgname;
                }
                document.getElementById("submit").value = "Add Product";
                document.getElementById("editno").value = "";
                break;
            }
        }
    } else {
        let prod = {
            name: name,
            catagory: catagory,
            price: price,
            img: imgname || "default.jpg",
            no: Math.round(Math.random() * 100000),
        };
        productList.push(prod);
    }

    localStorage.setItem('product', JSON.stringify(productList));

    document.getElementById('name').value = "";
    document.getElementById('price').value = "";
    document.getElementById('catagory').value = "";
    document.getElementById('img').value = "";

    addProductToList();
}

function addProductToList(filteredList = null) {
    const productsToDisplay = filteredList || JSON.parse(localStorage.getItem('product')) || [];

    let data = "<table><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Delete</th><th>Update</th></tr>";

    for (let i = 0; i < productsToDisplay.length; i++) {
        data += `
            <tr>
                <td><img class="adminimg" src='images/${productsToDisplay[i].img}'></td>
                <td>${productsToDisplay[i].name}</td>
                <td>${productsToDisplay[i].catagory}</td>
                <td>${productsToDisplay[i].price}</td>
                <td><a href='javascript:deleteProduct(${productsToDisplay[i].no})'>Delete</a></td>
                <td><a href='javascript:editProduct(${productsToDisplay[i].no})'>Update</a></td>
            </tr>`;
    }
    data += "</table>";
    document.getElementById('res').innerHTML = data;
}

function deleteProduct(no) {
    let productList = JSON.parse(localStorage.getItem('product')) || [];
    productList = productList.filter(prod => prod.no != no);
    localStorage.setItem('product', JSON.stringify(productList));
    addProductToList();
}

function editProduct(no) {
    let productList = JSON.parse(localStorage.getItem('product')) || [];
    for (let i = 0; i < productList.length; i++) {
        if (productList[i].no == no) {
            document.getElementById('name').value = productList[i].name;
            document.getElementById('catagory').value = productList[i].catagory;
            document.getElementById('price').value = productList[i].price;
            document.getElementById('submit').value = "Update Product";
            document.getElementById('editno').value = no;
            break;
        }
    }
}

function filterAndRender() {
    let allProducts = JSON.parse(localStorage.getItem('product')) || [];

    const categoryValue = document.getElementById("categoryFilter").value;
    const sortValue = document.getElementById("priceSort").value;
    const searchValue = document.getElementById("search").value.toLowerCase();

    let filtered = allProducts.filter(prod =>
        prod.name.toLowerCase().includes(searchValue)
    );

    if (categoryValue !== "") {
        filtered = filtered.filter(prod => prod.catagory === categoryValue);
    }

    if (sortValue === "low") {
        filtered.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    } else if (sortValue === "high") {
        filtered.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
    }

    addProductToList(filtered);
}

document.addEventListener("DOMContentLoaded", () => {
    addProductToList();

    document.getElementById("search").addEventListener("input", filterAndRender);
    document.getElementById("categoryFilter").addEventListener("change", filterAndRender);
    document.getElementById("priceSort").addEventListener("change", filterAndRender);
});
