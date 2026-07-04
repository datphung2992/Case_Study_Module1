let quanLy = new StudentManager("C04");
// CRUD: tương tác với giao diện

let quanLyUser = new UserManager();

// Người dùng đang đăng nhập
let currentUser = null;

// Update
function kiemTraDangNhap() {
    if (currentUser == null) {
        alert("Bạn cần đăng nhập trước.");
        hienThiFormDangNhap();
        return false;
    }
    return true;
}

function hienThiFormSua(id) {
    let thongTinSinhVien = quanLy.layThongTinSinhVien(id);
    document.getElementById("main").innerHTML = `
    <strong>Cập nhật sinh viên</strong>
    <br>
    <input type="number" placeholder="ID" id="id" value="${thongTinSinhVien.id}" readonly>
    <br>
    <input type="text" placeholder="Tên" id="name" value="${thongTinSinhVien.name}">
    <br>
    <input type="number" placeholder="Tuổi" id="age" value="${thongTinSinhVien.age}">
    <br>
    <input type="text" placeholder="Link Ảnh" id="img" value="${thongTinSinhVien.img}">
    <br>
    <button onclick="capNhatSinhVien(${id})">Xác nhận</button>
    `
}

function kiemTraDangNhap() {
    if (currentUser == null) {
        alert("Bạn cần đăng nhập trước.");
        hienThiFormDangNhap();
        return false;
    }
    return true;
}

function capNhatSinhVien(id) {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let img = document.getElementById("img").value;
    // newStudent
    let newStudent = new Student(id, name, age, img);
    quanLy.capNhatSinhVien(id, newStudent);
    alert("Cập nhật sinh viên thành công!");
    hienThiFormDangNhap();
}

// Create
function kiemTraDangNhap() {
    if (currentUser == null) {
        alert("Bạn cần đăng nhập trước.");
        hienThiFormDangNhap();
        return false;
    }
    return true;
}

function hienThiFormTao() {
    document.getElementById("main").innerHTML = `
    <strong>Tạo mới sinh viên</strong>
    <br>
    <input type="number" placeholder="ID" id="id">
    <br>
    <input type="text" placeholder="Tên" id="name">
    <br>
    <input type="number" placeholder="Tuổi" id="age">
    <br>
    <input type="text" placeholder="Link Ảnh" id="img">
    <br>
    <button onclick="themSinhVien()">Thêm</button>
    `
}

function kiemTraDangNhap() {
    if (currentUser == null) {
        alert("Bạn cần đăng nhập trước.");
        hienThiFormDangNhap();
        return false;
    }
    return true;
}

function themSinhVien() {
    let id = document.getElementById("id").value;
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let img = document.getElementById("img").value;
    // newStudent
    let newStudent = new Student(id, name, age, img);
    quanLy.themSinhVien(newStudent);
    alert("Thêm sinh viên thành công!");
    hienThiFormDangNhap();
}

function timKiemTheoTenGanDung() {
    let keyword = document.getElementById("keyword").value;
    let danhSachSV = quanLy.layDanhSachSinhVienTheoTenGanDung(keyword);
    hienThiHome(danhSachSV);
}

function hienThiHome(listStudent) {
    if (currentUser == null) {

        alert("Bạn cần đăng nhập trước.");

        hienThiFormDangNhap();

        return;

    }

    if(listStudent === undefined) {
        listStudent = quanLy.layDanhSachSinhVien();
    }
    document.getElementById("main").innerHTML = `
    <strong>Danh sách sinh viên</strong>
        <br>
        <table border="1">
            <tr>
                <th>ID</th>
                <th>Tên</th>
                <th>Tuổi</th>
                <th>Ảnh</th>
                <th colspan="2">Hành động</th>
            </tr>
            <tbody id="list">
            </tbody>
        </table>
    `;
    hienThiDanhSachVien(listStudent);
}

// Read
function hienThiDanhSachVien(listStudent) {
    let htmlStr = ``;
    for (let i = 0; i < listStudent.length; i++) {
        let student = listStudent[i];
        htmlStr += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td><img
                        src="${student.img}"
                        alt=""></td>
                <td>
                    <button onclick="hienThiFormSua(${student.id})">Sửa</button>
                </td>
                <td>
                    <button onclick="xoaSinhVien(${student.id})">Xóa</button>
                </td>
            </tr>
        `
    }
    document.getElementById("list").innerHTML = htmlStr;
}

function kiemTraDangNhap() {
    if (currentUser == null) {
        alert("Bạn cần đăng nhập trước.");
        hienThiFormDangNhap();
        return false;
    }
    return true;
}

function xoaSinhVien(id) {
    let xacNhan = confirm(`Bạn chắc chắn muốn xóa sinh viên có id ${id} ?`);
    if(xacNhan) {
        quanLy.xoaSinhVien(id);
        hienThiFormDangNhap();
    }
}

hienThiFormDangNhap();

// =========================
// ĐĂNG KÝ
// =========================

function hienThiFormDangKy() {

    document.getElementById("main").innerHTML = `
        <div class="form-auth">
        
        <h2>Đăng ký tài khoản</h2>

        <input id="username" placeholder="Tên đăng nhập">

        <br><br>

        <input
            type="password"
            id="password"
            placeholder="Mật khẩu">

        <br><br>

        <input
            type="password"
            id="confirmPassword"
            placeholder="Nhập lại mật khẩu">

        <br><br>

        <button onclick="dangKy()">

            Đăng ký

        </button>
        </div>
    `;

}

function dangKy() {

    let username = document.getElementById("username").value.trim();

    let password = document.getElementById("password").value;

    let confirmPassword = document.getElementById("confirmPassword").value;

    if (username == "") {

        alert("Tên đăng nhập không được để trống.");

        return;

    }

    if (password == "") {

        alert("Mật khẩu không được để trống.");

        return;

    }

    if (password != confirmPassword) {

        alert("Mật khẩu nhập lại không đúng.");

        return;

    }

    if (quanLyUser.kiemTraTonTai(username)) {

        alert("Tên đăng nhập đã tồn tại.");

        return;

    }

    let newUser = new User(username, password);

    quanLyUser.themUser(newUser);

    alert("Đăng ký thành công!");

    hienThiFormDangNhap();

}

// =========================
// ĐĂNG NHẬP
// =========================

function hienThiFormDangNhap() {

    document.getElementById("main").innerHTML = `
        <div class="form-auth">
        <h2>Đăng nhập</h2>

        <input
            id="username"
            placeholder="Tên đăng nhập">

        <br><br>

        <input
            type="password"
            id="password"
            placeholder="Mật khẩu">

        <br><br>

        <button onclick="dangNhap()">

            Đăng nhập

        </button>
        </div>
    `;

}

function dangNhap() {

    let username = document.getElementById("username").value.trim();

    let password = document.getElementById("password").value;

    let ketQua = quanLyUser.dangNhap(username, password);

    if (ketQua) {

        currentUser = username;

        alert("Đăng nhập thành công!");

        hienThiHome();

    } else {

        alert("Sai tên đăng nhập hoặc mật khẩu.");

    }

}

// =========================
// ĐĂNG XUẤT
// =========================

function dangXuat() {

    if (currentUser == null) {

        alert("Hiện tại chưa có tài khoản nào đăng nhập.");

        return;

    }

    currentUser = null;

    alert("Đăng xuất thành công.");

    hienThiFormDangNhap();

}

function timKiemTheoKhoangTuoi() {

    let tuoiTu = document.getElementById("tuoiTu").value;

    let tuoiDen = document.getElementById("tuoiDen").value;

    if (tuoiTu == "" || tuoiDen == "") {

        alert("Vui lòng nhập đầy đủ khoảng tuổi.");

        return;

    }

    let danhSach = quanLy.timTheoKhoangTuoi(tuoiTu, tuoiDen);

    hienThiHome(danhSach);

}