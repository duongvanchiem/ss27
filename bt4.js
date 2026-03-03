let courses = [
    { id: 1, name: "JavaScript Cơ Bản", instructor: "Thầy A", students: [] },
    { id: 2, name: "HTML CSS", instructor: "Cô B", students: [] }
];

let users = [
    { id: 1, name: "Nguyễn Văn A", registeredCourses: [] },
    { id: 2, name: "Trần Thị B", registeredCourses: [] }
];
function addCourse() {
    let id = +prompt("Nhập id khóa học:");

    if (courses.find(c => c.id === id)) {
        console.log("ID khóa học đã tồn tại.");
        return;
    }

    let name = prompt("Nhập tên khóa học:");
    let instructor = prompt("Nhập tên giáo viên:");

    courses.push({ id, name, instructor, students: [] });
    console.log("Thêm khóa học thành công!");
}
function searchCourse() {
    let keyword = prompt("Nhập tên khóa học cần tìm:");

    let result = courses.filter(c =>
        c.name.toLowerCase().includes(keyword.toLowerCase())
    );

    if (result.length === 0) {
        console.log("Không tìm thấy khóa học.");
    } else {
        console.table(result);
    }
}
function deleteCourse() {
    let id = +prompt("Nhập id khóa học cần xóa:");

    let index = courses.findIndex(c => c.id === id);

    if (index === -1) {
        console.log("Khóa học không tồn tại.");
        return;
    }
    courses.splice(index, 1);
    users.forEach(user => {
        user.registeredCourses = user.registeredCourses.filter(courseId => courseId !== id);
    });

    console.log("Xóa khóa học thành công!");
}
function addUser() {
    let id = +prompt("Nhập id người dùng:");

    if (users.find(u => u.id === id)) {
        console.log("ID người dùng đã tồn tại.");
        return;
    }

    let name = prompt("Nhập tên người dùng:");

    users.push({ id, name, registeredCourses: [] });
    console.log("Thêm người dùng thành công!");
}
function registerCourse() {
    let userId = +prompt("Nhập id người dùng:");
    let courseId = +prompt("Nhập id khóa học:");

    let user = users.find(u => u.id === userId);
    let course = courses.find(c => c.id === courseId);

    if (!user || !course) {
        console.log("Người dùng hoặc khóa học không tồn tại.");
        return;
    }

    if (user.registeredCourses.includes(courseId)) {
        console.log("Người dùng đã đăng ký khóa học này.");
        return;
    }

    user.registeredCourses.push(courseId);
    course.students.push(userId);

    console.log("Đăng ký khóa học thành công!");
}
function unregisterCourse() {
    let userId = +prompt("Nhập id người dùng:");
    let courseId = +prompt("Nhập id khóa học:");

    let user = users.find(u => u.id === userId);
    let course = courses.find(c => c.id === courseId);

    if (!user || !course) {
        console.log("Người dùng hoặc khóa học không tồn tại.");
        return;
    }

    user.registeredCourses = user.registeredCourses.filter(id => id !== courseId);
    course.students = course.students.filter(id => id !== userId);

    console.log("Hủy đăng ký thành công!");
}
function showUserCourses() {
    let userId = +prompt("Nhập id người dùng:");

    let user = users.find(u => u.id === userId);

    if (!user) {
        console.log("Người dùng không tồn tại.");
        return;
    }

    if (user.registeredCourses.length === 0) {
        console.log("Người dùng chưa đăng ký khóa học nào.");
        return;
    }

    let result = courses.filter(c => user.registeredCourses.includes(c.id));

    console.table(result);
}
let mainChoice;

do {
    mainChoice = prompt(`
1. Quản lý khóa học
2. Quản lý người dùng
3. Thoát
Chọn chức năng:
    `);

    switch (mainChoice) {
        case "1":
            let courseChoice;
            do {
                courseChoice = prompt(`
--- QUẢN LÝ KHÓA HỌC ---
1. Thêm khóa học
2. Tìm kiếm khóa học
3. Xóa khóa học
4. Thoát
Chọn chức năng:
                `);

                switch (courseChoice) {
                    case "1": addCourse(); break;
                    case "2": searchCourse(); break;
                    case "3": deleteCourse(); break;
                    case "4": break;
                    default: console.log("Lựa chọn không hợp lệ.");
                }

            } while (courseChoice !== "4");
            break;

        case "2":
            let userChoice;
            do {
                userChoice = prompt(`
--- QUẢN LÝ NGƯỜI DÙNG ---
1. Thêm người dùng
2. Đăng ký khóa học
3. Hủy đăng ký khóa học
4. Hiển thị khóa học của người dùng
5. Thoát
Chọn chức năng:
                `);

                switch (userChoice) {
                    case "1": addUser(); break;
                    case "2": registerCourse(); break;
                    case "3": unregisterCourse(); break;
                    case "4": showUserCourses(); break;
                    case "5": break;
                    default: console.log("Lựa chọn không hợp lệ.");
                }

            } while (userChoice !== "5");
            break;

        case "3":
            console.log("Thoát chương trình.");
            break;

        default:
            console.log("Lựa chọn không hợp lệ.");
    }

} while (mainChoice !== "3");