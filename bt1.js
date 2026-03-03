let products = [
    {
        id: 1,
        name: "mèn mén",
        price: 20000,
        quantity: 20,
        category: "món ăn dân tộc Mông"
    },
    {
        id: 2,
        name: "mứt",
        price: 80000,
        quantity: 21,
        category: "món ăn dân tộc Kinh"
    },
    {
        id: 3,
        name: "cơm lam",
        price: 40000,
        quantity: 15,
        category: "món ăn dân tộc Mông"
    },
    {
        id: 4,
        name: "bánh đậu xanh",
        price: 60000,
        quantity: 30,
        category: "món ăn dân tộc Kinh"
    }
];

let cart = [];
function showByCategory() {
    let category = prompt("Nhập tên danh mục:");

    let result = products.filter(product =>
        product.category.toLowerCase() === category.toLowerCase()
    );

    if (result.length === 0) {
        console.log("Không có sản phẩm thuộc danh mục này.");
    } else {
        console.table(result);
    }
}
function buyProduct() {
    let id = +prompt("Nhập ID sản phẩm muốn mua:");

    let product = products.find(p => p.id === id);

    if (!product) {
        console.log("Sản phẩm không có trong cửa hàng.");
        return;
    }

    if (product.quantity === 0) {
        console.log("Sản phẩm đã hết hàng.");
        return;
    }

    let quantityBuy = +prompt("Nhập số lượng muốn mua:");

    if (quantityBuy > product.quantity) {
        console.log("Không đủ số lượng trong kho.");
        return;
    }
    product.quantity -= quantityBuy;
    let cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        cartItem.quantity += quantityBuy;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantityBuy
        });
    }

    console.log("Mua thành công!");
}
function sortAscending() {
    let sorted = [...products].sort((a, b) => a.price - b.price);
    console.table(sorted);
}

function sortDescending() {
    let sorted = [...products].sort((a, b) => b.price - a.price);
    console.table(sorted);
}
function calculateTotal() {
    if (cart.length === 0) {
        console.log("Giỏ hàng đang trống.");
        return;
    }

    let total = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0
    );

    console.table(cart);
    console.log("Tổng tiền thanh toán:", total.toLocaleString(), "VND");
}
let choice;

do {
    choice = prompt(`
1. Hiển thị sản phẩm theo danh mục
2. Mua sản phẩm
3. Sắp xếp giá tăng dần
4. Sắp xếp giá giảm dần
5. Tính tiền giỏ hàng
6. Thoát
Chọn chức năng:
    `);

    switch (choice) {
        case "1":
            showByCategory();
            break;
        case "2":
            buyProduct();
            break;
        case "3":
            sortAscending();
            break;
        case "4":
            sortDescending();
            break;
        case "5":
            calculateTotal();
            break;
        case "6":
            console.log("Thoát chương trình.");
            break;
        default:
            console.log("Lựa chọn không hợp lệ.");
    }

} while (choice !== "6");