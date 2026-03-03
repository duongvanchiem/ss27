let phones = [
    { id: 1, name: "iPhone 15", price: 25000000, quantity: 5, company: "Apple" },
    { id: 2, name: "Galaxy S24", price: 22000000, quantity: 7, company: "Samsung" },
    { id: 3, name: "Xiaomi 14", price: 15000000, quantity: 10, company: "Xiaomi" }
];

let cart = [];
function showByCompany() {
    let company = prompt("Nhập tên hãng:");

    let result = phones.filter(phone =>
        phone.company.toLowerCase() === company.toLowerCase()
    );

    if (result.length === 0) {
        console.log("Không có điện thoại thuộc hãng này.");
    } else {
        console.table(result);
    }
}
function addPhone() {
    let id = +prompt("Nhập id:");
    
    if (phones.find(p => p.id === id)) {
        console.log("ID đã tồn tại.");
        return;
    }

    let name = prompt("Nhập tên điện thoại:");
    let price = +prompt("Nhập giá:");
    let quantity = +prompt("Nhập số lượng:");
    let company = prompt("Nhập hãng:");

    phones.push({ id, name, price, quantity, company });

    console.log("Thêm điện thoại thành công!");
}
function searchPhone() {
    let keyword = prompt("Nhập id hoặc tên điện thoại:");

    let result = phones.filter(phone =>
        phone.id == keyword ||
        phone.name.toLowerCase().includes(keyword.toLowerCase())
    );

    if (result.length === 0) {
        console.log("Không tìm thấy điện thoại.");
    } else {
        console.table(result);
    }
}
function buyPhone() {
    let id = +prompt("Nhập id điện thoại cần mua:");
    let phone = phones.find(p => p.id === id);

    if (!phone) {
        console.log("Điện thoại không tồn tại.");
        return;
    }

    if (phone.quantity === 0) {
        console.log("Điện thoại đã hết hàng.");
        return;
    }

    let qty = +prompt("Nhập số lượng muốn mua:");

    if (qty > phone.quantity) {
        console.log("Không đủ số lượng trong kho.");
        return;
    }

    phone.quantity -= qty;

    let cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        cartItem.quantity += qty;
    } else {
        cart.push({
            id: phone.id,
            name: phone.name,
            price: phone.price,
            quantity: qty
        });
    }

    console.log("Mua thành công!");
}
function checkout() {
    if (cart.length === 0) {
        console.log("Giỏ hàng đang trống.");
        return;
    }

    let total = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0
    );

    console.log("Tổng tiền thanh toán:", total.toLocaleString(), "VND");
    console.log("Thanh toán thành công!");

    cart = []; 
}
function sortAscending() {
    let sorted = [...phones].sort((a, b) => a.price - b.price);
    console.table(sorted);
}

function sortDescending() {
    let sorted = [...phones].sort((a, b) => b.price - a.price);
    console.table(sorted);
}
function totalStockValue() {
    let total = phones.reduce((sum, phone) =>
        sum + phone.price * phone.quantity, 0
    );

    console.log("Tổng giá trị điện thoại trong kho:", total.toLocaleString(), "VND");
}
function totalByCompany() {
    let result = {};

    phones.forEach(phone => {
        if (!result[phone.company]) {
            result[phone.company] = 0;
        }
        result[phone.company] += phone.quantity;
    });

    console.log("Tổng số lượng theo từng hãng:");
    for (let company in result) {
        console.log(company + " - " + result[company]);
    }
}
let choice;

do {
    choice = prompt(`
1. Hiển thị điện thoại theo hãng
2. Thêm điện thoại mới
3. Tìm kiếm điện thoại
4. Mua điện thoại
5. Thanh toán
6. Sắp xếp giá tăng dần
7. Sắp xếp giá giảm dần
8. Hiển thị tổng giá trị kho
9. Hiển thị tổng số lượng theo hãng
10. Thoát
Chọn chức năng:
    `);

    switch (choice) {
        case "1":
            showByCompany();
            break;
        case "2":
            addPhone();
            break;
        case "3":
            searchPhone();
            break;
        case "4":
            buyPhone();
            break;
        case "5":
            checkout();
            break;
        case "6":
            sortAscending();
            break;
        case "7":
            sortDescending();
            break;
        case "8":
            totalStockValue();
            break;
        case "9":
            totalByCompany();
            break;
        case "10":
            console.log("Thoát chương trình.");
            break;
        default:
            console.log("Lựa chọn không hợp lệ.");
    }

} while (choice !== "10");