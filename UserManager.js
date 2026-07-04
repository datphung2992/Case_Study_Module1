class UserManager {

    listUser;

    constructor() {

        this.listUser = this.layRaTuLocalStorage();

        if (this.listUser.length == 0) {

            this.listUser.push(new User("admin", "123456"));
            this.listUser.push(new User("user", "123456"));

            this.luuLocalStorage();
        }

    }

    // Lưu danh sách tài khoản vào LocalStorage
    luuLocalStorage() {
        localStorage.setItem("listUser", JSON.stringify(this.listUser));
    }

    // Lấy danh sách tài khoản từ LocalStorage
    layRaTuLocalStorage() {
        let data = localStorage.getItem("listUser");

        if (data) {
            return JSON.parse(data);
        }

        return [];
    }

    // Thêm tài khoản mới
    themUser(newUser) {
        this.listUser.push(newUser);
        this.luuLocalStorage();
    }

    // Lấy toàn bộ danh sách tài khoản
    layDanhSachUser() {
        return this.listUser;
    }

    // Kiểm tra username đã tồn tại chưa
    kiemTraTonTai(username) {

        for (let i = 0; i < this.listUser.length; i++) {

            let user = this.listUser[i];

            if (user.username === username) {
                return true;
            }

        }

        return false;
    }

    // Kiểm tra đăng nhập
    dangNhap(username, password) {

        for (let i = 0; i < this.listUser.length; i++) {

            let user = this.listUser[i];

            if (user.username === username &&
                user.password === password) {

                return true;

            }

        }

        return false;
    }

    // Xóa tài khoản theo username
    xoaUser(username) {

        for (let i = 0; i < this.listUser.length; i++) {

            if (this.listUser[i].username === username) {

                this.listUser.splice(i, 1);

                this.luuLocalStorage();

                return true;

            }

        }

        return false;
    }

}