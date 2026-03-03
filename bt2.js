let books = [
    { id: 1, name: "Dế Mèn Phiêu Lưu Ký", price: 50000, quantity: 10, category: "Thiếu nhi" },
    { id: 2, name: "Lão Hạc", price: 40000, quantity: 8, category: "Văn học" },
    { id: 3, name: "Đắc Nhân Tâm", price: 90000, quantity: 15, category: "Kỹ năng" },
    { id: 4, name: "Sherlock Holmes", price: 120000, quantity: 5, category: "Trinh thám" }
];

let cart = [];
function showByCategory() {
    let category = prompt("Nhập thể loại sách:");

    let result = books.filter(book =>
        book.category.toLowerCase() === category.toLowerCase()
    );

    if (result.length === 0) {
        console.log("Không có sách trong thể loại này.");
    } else {
        console.table(result);
    }
}
function addBook() {
    let id = +prompt("Nhập id sách:");
    if (books.find(book => book.id === id)) {
        console.log("ID đã tồn tại.");
        return;
    }

    let name = prompt("Nhập tên sách:");
    let price = +prompt("Nhập giá sách:");
    let quantity = +prompt("Nhập số lượng:");
    let category = prompt("Nhập thể loại:");

    books.push({ id, name, price, quantity, category });

    console.log("Thêm sách thành công!");
}
function searchBook() {
    let keyword = prompt("Nhập tên hoặc id sách cần tìm:");

    let result = books.filter(book =>
        book.id == keyword ||
        book.name.toLowerCase().includes(keyword.toLowerCase())
    );

    if (result.length === 0) {
        console.log("Không tìm thấy sách.");
    } else {
        console.table(result);
    }
}
function buyBook() {
    let id = +prompt("Nhập id sách cần mua:");
    let book = books.find(b => b.id === id);

    if (!book) {
        console.log("Sách không tồn tại.");
        return;
    }

    if (book.quantity === 0) {
        console.log("Sách đã hết hàng.");
        return;
    }

    let qty = +prompt("Nhập số lượng muốn mua:");

    if (qty > book.quantity) {
        console.log("Không đủ số lượng trong kho.");
        return;
    }
    book.quantity -= qty;
    let cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        cartItem.quantity += qty;
    } else {
        cart.push({
            id: book.id,
            name: book.name,
            price: book.price,
            quantity: qty
        });
    }

    console.log("Mua sách thành công!");
}
function sortAscending() {
    let sorted = [...books].sort((a, b) => a.price - b.price);
    console.table(sorted);
}

function sortDescending() {
    let sorted = [...books].sort((a, b) => b.price - a.price);
    console.table(sorted);
}
function calculateCart() {
    if (cart.length === 0) {
        console.log("Giỏ hàng đang trống.");
        return;
    }

    let totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    let totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    console.table(cart);
    console.log("Tổng số sách đã mua:", totalQuantity);
    console.log("Tổng tiền:", totalPrice.toLocaleString(), "VND");
}
function totalStock() {
    let total = books.reduce((sum, book) => sum + book.quantity, 0);
    console.log("Tổng số lượng sách trong kho:", total);
}
let choice;
do {
    choice = prompt(`
1. Hiển thị sách theo thể loại
2. Thêm sách mới
3. Tìm kiếm sách
4. Mua sách
5. Sắp xếp giá tăng dần
6. Sắp xếp giá giảm dần
7. Tính tổng giỏ hàng
8. Hiển thị tổng số lượng sách trong kho
9. Thoát
Chọn chức năng:
    `);

    switch (choice) {
        case "1":
            showByCategory();
            break;
        case "2":
            addBook();
            break;
        case "3":
            searchBook();
            break;
        case "4":
            buyBook();
            break;
        case "5":
            sortAscending();
            break;
        case "6":
            sortDescending();
            break;
        case "7":
            calculateCart();
            break;
        case "8":
            totalStock();
            break;
        case "9":
            console.log("Thoát chương trình.");
            break;
        default:
            console.log("Lựa chọn không hợp lệ.");
    }

} while (choice !== "9");