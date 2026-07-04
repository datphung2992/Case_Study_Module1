class StudentManager {
    // Tương tác: CRUD trực tiếp với dữ liệu
    name;
    listStudent; // mảng sinh viên chứa các đối tượng sinh viên

    constructor(nameInput) {
        this.name = nameInput;
        // Khởi tao 2 sinh viên để TEST
        this.listStudent = this.layRaTuLocalStorage();
    }

    timTheoKhoangTuoi(tu, den) {

        let danhSachTimThay = [];

        for (let i = 0; i < this.listStudent.length; i++) {

            let student = this.listStudent[i];

            if (student.age >= tu && student.age <= den) {

                danhSachTimThay.push(student);

            }

        }

        return danhSachTimThay;

    }

    layDanhSachSinhVienTheoTenGanDung(keyword) {
        let danhSachTimThay = [];
        for (let i = 0; i < this.listStudent.length; i++) {
            let student = this.listStudent[i];
            // includes
            if(student.name.includes(keyword)) {
                danhSachTimThay.push(student);
            }
        }
        return danhSachTimThay;
    }

    // đoạn nào lấy ra thì gọi layRaTuLocalStorage, đoạn nào lưu vào thì gọi luuLocalStorage;

    luuLocalStorage() {
        // localStorage chỉ có thể lưu chuỗi
        // mảng -> biến mảng thành chuỗi -> sử dụng JSON.stringify()
        localStorage.setItem("listStudent", JSON.stringify(this.listStudent));
    }

    layRaTuLocalStorage() {
        // lay ta tu localStorage thì sẽ là chuỗi -> JSON.parse để biến ngược lại thành mảng
        let listStudentSaved = localStorage.getItem("listStudent");
        if(listStudentSaved) {
            return JSON.parse(listStudentSaved);
        } else {
            return [];
        }
    }

    capNhatSinhVien(id, newStudent){
        let viTriSinhVien = this.layViTriSinhVienTheoId(id);
        this.listStudent[viTriSinhVien] = newStudent;
        this.luuLocalStorage();
    }

    layThongTinSinhVien(id) {
        let viTriSinhVien = this.layViTriSinhVienTheoId(id);
        return this.listStudent[viTriSinhVien];
    }

    layDanhSachSinhVien() {
        return this.listStudent;
    }

    themSinhVien(newStudent) {
        this.listStudent.push(newStudent);
        this.luuLocalStorage();
    }

    xoaSinhVien(id) {
        // xóa 1 phần tử cần index trong mảng
        let viTriSinhVien = this.layViTriSinhVienTheoId(id); // gọi hàm trong cùng class
        this.listStudent.splice(viTriSinhVien, 1);
        this.luuLocalStorage();
    }

    layViTriSinhVienTheoId(id) {
        for (let i = 0; i < this.listStudent.length; i++) {
            let student = this.listStudent[i];
            if(student.id == id) {
                return i;
            }
        }
        return -1;
    }
}