//tạo ứng dụng
const express = require("express")
var app = express(); //tạo ứng dụng nodejs
const port = 3000;

//cấu hình ứng dụng NodeJS
app.use(express.json());  //cho phép đọc dữ liệu dạng json
const cors = require("cors")
app.use(cors()); //cho phép mọi nguồi bên ngoài request đến ứnd dụng

app.use(express.static("./public"))

//kết nối database
const { Sequelize, DataTypes } = require('sequelize');
const db = new Sequelize('polyhotel', 'root', '', { host: 'localhost', dialect: 'mysql' });

// khai báo các model (diễn tả cấu trúc table) 
// model diễn tả cấu trúc table users 

const UserModel = db.define('users', {

    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

    name: { type: DataTypes.STRING },

    email: { type: DataTypes.STRING },

    password_hash: { type: DataTypes.STRING },

    role: { type: DataTypes.TINYINT, defaultValue: 0 },

    is_locked: { type: DataTypes.TINYINT, defaultValue: 0 },

    token: { type: DataTypes.STRING, allowNull: true },

    email_verify_at: { type: DataTypes.DATE, allowNull: true },

    phone: { type: DataTypes.STRING, allowNull: true },

    address: { type: DataTypes.STRING, allowNull: true }

},

    { timestamps: false, tableName: "users" }

);
// model diễn tả cấu trúc  table services
const ServiceModel = db.define('services', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    image_url: { type: DataTypes.STRING },
    price: { type: DataTypes.INTEGER },
    order_index: { type: DataTypes.INTEGER, defaultValue: 0 },
    is_visible: { type: DataTypes.TINYINT, defaultValue: 1 },
    createdAt: { type: DataTypes.DATE, allowNull: true },
    updatedAt: { type: DataTypes.DATE, allowNull: true }
},
    { timestamps: true, tableName: "services" }
);
// model diễn tả cấu trúc  table tags
const TagModel = db.define('tag',
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        name: { type: DataTypes.STRING },
        order_index: { type: DataTypes.INTEGER, defaultValue: 0 },
        is_visible: { type: DataTypes.TINYINT, defaultValue: 1 },
    },
    { timestamps: false, tableName: "tags" }
);
// model diễn tả cấu trúc  table blogs
const BlogModel = db.define('blog',
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        title: { type: DataTypes.STRING },
        content: { type: DataTypes.TEXT, allowNull: true },
        image_url: { type: DataTypes.STRING, allowNull: true },
        is_visible: { type: DataTypes.TINYINT, defaultValue: 1 },
        is_featured: { type: DataTypes.TINYINT, defaultValue: 1 },
        published_at: { type: DataTypes.DATE, allowNull: true },
        createdAt: { type: DataTypes.DATE, allowNull: true },
        updatedAt: { type: DataTypes.DATE, allowNull: true }
    }, { timestamps: true, tableName: "blogs" }
);
// model diễn tả cấu trúc table room_types
const RoomTypesModel = db.define('room_types',
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        name: { type: DataTypes.STRING },
        image_url: { type: DataTypes.STRING, allowNull: true },
        price_per_night: { type: DataTypes.INTEGER, defaultValue: 0 },
        description: { type: DataTypes.TEXT },
        is_visible: { type: DataTypes.TINYINT },
        order_index: { type: DataTypes.INTEGER, defaultValue: 0 },
        createdAt: { type: DataTypes.DATE, allowNull: true },
        updatedAt: { type: DataTypes.DATE, allowNull: true }
    },
    { timestamps: true, tableName: "room_types" }
);
// model diễn tả cấu trúc  table rooms
const RoomModel = db.define('room',
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        name: { type: DataTypes.STRING },
        image_url: { type: DataTypes.STRING, allowNull: true },
        room_type_id: { type: DataTypes.INTEGER },
        is_visible: { type: DataTypes.TINYINT, defaultValue: 1 },
        hot: { type: DataTypes.TINYINT, defaultValue: 1 },
        status: { type: DataTypes.ENUM('available', 'booked', 'cleaning', 'maintenance') },
        createdAt: { type: DataTypes.DATE, allowNull: true },
        updatedAt: { type: DataTypes.DATE, allowNull: true }
    },
    { timestamps: true, tableName: "rooms" }
);
// model diễn tả cấu trúc table room_images
const RoomImagesModel = db.define('room_images',
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        room_id: { type: DataTypes.INTEGER },
            is_primary: { type: DataTypes.TINYINT, defaultValue: 0 },

        image_url: { type: DataTypes.STRING, allowNull: true }
    },
    { timestamps: false, tableName: "room_images" }
);
// model diễn tả cấu trúc table room_tags (các tag của 1 rooms)
const RoomTagsModel = db.define('room_tags', {
    room_id: { type: DataTypes.INTEGER, primaryKey: true },
    tag_id: { type: DataTypes.INTEGER, primaryKey: true },
},
    { timestamps: false, tableName: "room_tags" }
);
// model diễn tả cấu trúc table bookings
const BookingModel = db.define('bookings', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    room_id: { type: DataTypes.INTEGER, allowNull: false },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    check_in_date: { type: DataTypes.DATE },
    check_out_date: { type: DataTypes.DATE },
    status: { type: DataTypes.ENUM('pending', 'confirmed', 'checked_in', 'cancelled') },
    total_price: { type: DataTypes.INTEGER, defaultValue: 0 },
    createdAt: { type: DataTypes.DATE, allowNull: true },
    updatedAt: { type: DataTypes.DATE, allowNull: true }
},
    { timestamps: false, tableName: "bookings" }
);

// model diễn tả cấu trúc table booking_services
const BookingServiceModel = db.define('booking_services', {
    booking_id: { type: DataTypes.INTEGER, primaryKey: true },
    service_id: { type: DataTypes.INTEGER, primaryKey: true },
    quantity: { type: DataTypes.INTEGER }
},
    { timestamps: false, tableName: "booking_services" }
);
// model diễn tả cấu trúc table banners
const BannerModel = db.define('banners', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    caption: { type: DataTypes.STRING, allowNull: true },
    image_url: { type: DataTypes.STRING },
    order_index: { type: DataTypes.INTEGER, defaultValue: 0 }
},
    { timestamps: false, tableName: "banners" }
);

//routes
app.get("/api/rooms", async (req, res) => {
    const data_arr = await RoomModel.findAll({
        where: { is_visible: 1 },
        order: [['name', 'ASC']],
    })
    res.json(data_arr);
})
app.get("/api/rooms_with_status/:status", async (req, res) => {
    let status = req.params.status
    let sql = `SELECT * FROM rooms WHERE status = '${status}'`
    const [data_arr] = await db.query(sql);
    res.json(data_arr);
})

app.get("/api/rooms_with_type/:type", async (req, res) => {
    let type = req.params.type
    let sql = `SELECT * FROM rooms WHERE is_visible = 1 AND room_type_id = ${type}`
    const [data_arr, metadata] = await db.query(sql);
    res.json(data_arr);
})
app.get("/api/rooms_with_tag/:tag", async (req, res) => {
    let tag = req.params.tag
    let sql = `
    SELECT rooms.* FROM rooms, room_tags  , tags
    WHERE rooms.id = room_tags.room_id AND room_tags.tag_id = tags.id
    AND rooms.is_visible = 1 AND tags.name= '${tag}'
    `
    const [data_arr, metadata] = await db.query(sql);
    res.json(data_arr);
})
app.get("/api/rooms_hot/", async (req, res) => {
    const soluong = parseInt(req.query.soluong, 10) || 6;
    const sql = ` 
    SELECT rooms.id,rooms.name, rooms.image_url, GROUP_CONCAT(tags.name SEPARATOR ', ') AS tags 
    FROM rooms, room_tags, tags 
    WHERE rooms.id = room_tags.room_id AND room_tags.tag_id = tags.id AND rooms.hot = 1  
    GROUP BY rooms.id, rooms.name, rooms.image_url  
    ORDER BY rooms.updatedAt DESC LIMIT 0, ${soluong} 
    `;
    const [data_arr] = await db.query(sql);
    res.json(data_arr);

})

app.get("/api/room/:id", async (req, res) => {
    const id = req.params.id;
    const room = await RoomModel.findByPk(id)

    //lấy  hình phụ của rooms
    const primary_image = await RoomImagesModel.findOne({
        where: { room_id: id, is_primary: 1 }
    })
    const ext_images = await RoomImagesModel.findAll({
        where: { room_id: id, is_primary: 0 },
        order: [['is_primary', 'DESC']],
    })

    //lấy các tags của room    
    let sql = `SELECT tags.id, tags.name FROM tags, room_tags 
    WHERE tags.id= room_tags.tag_id AND tags.is_visible=1 
    AND room_tags.room_id = '${id}'
    ORDER BY tags.order_index ASC `
    const [tags, metadata] = await db.query(sql);
    res.json({ room, tags, primary_image, ext_images });
})

app.get("/api/room_types/", async (req, res) => {
    const data_arr = await RoomTypesModel.findAll({
        where: { is_visible: 1 },
        order: [['order_index', 'ASC']],
    })
    res.json(data_arr);
})

app.get("/api/rooms_with_type/:type", async (req, res) => {
    let type = req.params.type;

    if (isNaN(type)) return res.json([]);
    const sql = ` 
    SELECT rooms.id, rooms.name, rooms.image_url, GROUP_CONCAT(tags.name SEPARATOR ', ') AS tags 
    FROM rooms, room_tags, tags 
    WHERE rooms.id = room_tags.room_id AND room_tags.tag_id = tags.id  
    AND rooms.is_visible = 1AND rooms.room_type_id = ${type} 
    GROUP BY rooms.id, rooms.name, rooms.image_url  
    ORDER BY rooms.updatedAt DESC`;
    const [data_arr] = await db.query(sql);
    res.json(data_arr);

})
app.get("/api/services/", async (req, res) => {
    const data_arr = await ServiceModel.findAll({
        where: { is_visible: 1 },
        order: [['order_index', 'ASC']],
    })
    res.json(data_arr);
})
app.get("/api/tags/", async (req, res) => {
    const data_arr = await TagModel.findAll({
        where: { is_visible: 1 },
        order: [['order_index', 'ASC']],
    })
    res.json(data_arr);
})
app.get("/api/blog_hot/", async (req, res) => {
    const data_arr = await BlogModel.findAll({
        where: { is_visible: 1, is_featured: 1 },
        order: [['published_at', 'DESC']],
        offset: 0, limit: 9
    })
    res.json(data_arr);

})
app.get("/api/blogs/", async (req, res) => {
    const data_arr = await BlogModel.findAll({
        where: { is_visible: 1 },
        order: [['published_at', 'DESC']],
    })
    res.json(data_arr);

})
app.get("/api/blog/:id", async (req, res) => {
    const blog = await BlogModel.findByPk(req.params.id)
    res.json(blog);
})
app.get("/api/bookings_of_user/:user_id", async (req, res) => {
    let user_id = req.params.user_id
    const data_arr = await BookingModel.findAll({
        where: { user_id: user_id },
        order: [['check_in_date', 'DESC']],
    })
    res.json(data_arr);
})
app.get("/api/booking/:id", async (req, res) => {
    let id = req.params.id
    const booking = await BookingModel.findByPk(id);
    const sql = `SELECT bookings.* FROM bookings, booking_services 
    WHERE bookings.id = booking_services.booking_id
    AND bookings.id = ${id}`
    const [services, metadata] = await db.query(sql);
    res.json({ booking, services });
})
app.get("/api/banners/", async (req, res) => {
    const data_arr = await BannerModel.findAll({
        order: [['order_index', 'ASC']],
    })
    res.json(data_arr);
})

app.post("/api/dang_ky", async (req, res) => {
    const { hoten, email, phone, matkhau, nhaplaimatkhau } = req.body;
    console.log(req.body)
    //Validate  
    if (!hoten || !email || !phone || !matkhau || !nhaplaimatkhau) {
        return res.status(400).json({ message: "Vui lòng điền đầy đủ thông tin." });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Email không hợp lệ." });
    }
    if (matkhau !== nhaplaimatkhau) {
        return res.status(400).json({ message: "Mật khẩu không trùng khớp." });
    }

    //Lưu vào db + xác thực 
    try {
        // Kiểm tra email tồn tại 
        const existing = await UserModel.findOne({ where: { email } });
        if (existing) return res.status(400).json({ message: "Email đã tồn tại" });

        // hash mật khẩu 
        const bcryptjs = require("bcryptjs");
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(matkhau, salt);


        //Tạo mã xác thực --- 
        const token = Math.random().toString(36);


        // --- Lưu vào DB --- 
        await UserModel.create({
            name: hoten,
            phone: phone,
            email: email,
            password_hash: hashedPassword,
            token: token
        });


        // --- Gửi mail xác thực --- 
        const verifyLink = `http://localhost:3000/xac_thuc?email=${email}&token=${token}`;


        //Gửi mail 
        const nodemailer = require('nodemailer');
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: { user: 'emailcủabạn', pass: 'mrih ugic tsfb jlfc' },
            tls: { rejectUnauthorized: false }
        });
        const noidungthu = `<div style="border: 2px solid #0d6efd; padding: 10px 20px; 
    
                margin:auto; width: 750px; text-align:center; font-size: 20px;  
    
                border-radius: 10px"> 
    <h3>Ban quản trị PolyHotel xin chào thành viên mới</h3> 
    <p>Cảm ơn bạn đã đăng ký tại Poly Hotel. Vui lòng xác thực tài khoản  
    
                bằng cách nhắp vào liên kết bên dưới:</p> 
    <p><a href="${verifyLink}">Xác thực</a></p><p>Thân ái!</p> 
    </div>`;
        const mailOptions = {
            from: 'thaylongweb@gmail.com', to: email, subject: 'Thư xác thực tài khoản',
            html: noidungthu,
        };
        transporter.sendMail(mailOptions, function (error, info) {
            if (error) console.log(error);
            console.log('Đã gửi mail: ' + info.response);
            //res.json({message:"Đã gửi mail xong"}); 
        });
        res.json({ message: "OK" });
    } //try 
    catch (err) {
        console.error("Lỗi đăng ký:", err);
        res.status(500).json({ message: "Có lỗi xảy ra, vui lòng thử lại." });
    }

})

app.get("/xac_thuc", async (req, res) => {
    const { email, token } = req.query;
    const user = await UserModel.findOne({ where: { email, token: token } });
    if (!user) return res.status(400).send("Thông tin xác thực không hợp lệ.");


    user.email_verify_at = new Date();
    user.token = null;
    await user.save();
    res.send("Xác thực tài khoản thành công. Bạn có thể đăng nhập.");

});

app.post(`/api/dang_nhap`, async (req, res) => {
    let { email, matkhau } = req.body;
    // Validate đầu vào 
    if (!email || !matkhau) {
        return res.status(400).json({ status: 5, message: "Nhập email và mật khẩu nhé" });
    }
    try {
        const user = await UserModel.findOne({ where: { email } });
        if (!user) {
            return res.json({ status: 4, message: "Email không tồn tại" });
        }
        if (user.is_locked === 1) {
            return res.json({ status: 3, message: "Tài khoản đã bị khóa" });
        }
        // Đánh giámật khẩu  
        const bcrypt = require('bcryptjs');
        const isMatch = await bcrypt.compare(matkhau, user.password_hash);
        if (!isMatch) {
            return res.json({ status: 2, message: "Mật khẩu không đúng" });
        }


        // Tạo token 
        const jwt = require('jsonwebtoken');
        const token = jwt.sign({ id: user.id, email: user.email }, "troi oi", { expiresIn: "1h" });
        return res.json({
            status: 1,

            message: "Đăng nhập thành công",

            token,
            user: { id: user.id, email: user.email, hoten: user.name }
        });
    }//try  
    catch (error) {
        console.error("Lỗi khi đăng nhập:", error);
        return res.status(500).json({ status: 0, message: "Lỗi server" });
    }
});
app.post("/api/quen_pass", async (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.json({ status: 1, message: "Vui lòng nhập email." });
    }
    try {

        //lấy user từ database 
        const user = await UserModel.findOne({ where: { email } });
        if (!user) {
            return res.json({ status: 1, message: "Email không tồn tại trong hệ thống." });
        }


        //phát sinh mật khẩu mới ,mã hóa và cập nhật db 
        const newPass = Math.random().toString(36).slice(-8);
        const bcryptjs = require("bcryptjs");
        const hashedPass = await bcryptjs.hash(newPass, 10);
        await user.update({ password_hash: hashedPass })


        //Gửi mail 
        const nodemailer = require('nodemailer');
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: { user: 'thaylongweb@gmail.com', pass: 'mrih ugic tsfb jlfc ' },
            tls: { rejectUnauthorized: false }
        });
        const noidungthu = ` 
             <p>Chào bạn,</p> 
             <p>Mật khẩu mới của bạn là: <strong>${newPass}</strong></p> 
             <p>Vui lòng đăng nhập và đổi lại mật khẩu.</p> 
             <hr>
             <p>Trân trọng,<br>Poly Hotel</p>  
             `;
        const mailOptions = {
            from: '"Poly Hotel" <thaylongweb@gmail.com>',
            to: email,
            subject: "Khôi phục mật khẩu - Poly Hotel",
            html: noidungthu,
        };
        transporter.sendMail(mailOptions, function (error, info) {
            if (error) console.log(error);
            console.log('Đã gửi mail: ' + info.response);

            //res.json({message:"Đã gửi mail xong"}); 
            res.json({ status: 0, message: "Mật khẩu mới đã được gửi qua email." });
        });

        //res.json({ status: 0, message: "Mật khẩu mới đã được gửi qua email." }); 
    } catch (err) {
        console.error(err);
        res.status(500).json({ status: 1, message: "Lỗi server. Vui lòng thử lại sau." });
    }

});

app.post("/api/doi_pass", async (req, res) => { 
try { 
    //lấy token 
    const token = req.headers.authorization?.split(" ")[1]; //Bearer g74fskgdk4vs 
    if (!token) return res.json({ status: 2, message: "Không có token" }); 
    
     
    // Kiểm tra token 
    const jwt = require('jsonwebtoken'); 
    let decoded; 
    try { decoded = jwt.verify(token, "troi oi") }  
    catch (err) { 
    return res.json({ status: 2, message: "Token không hợp lệ hoặc đã hết hạn" }); 
    } 
    
     
    const { id, email } = decoded; 
    
     
    // Lấy dữ liệu từ body 
    const { oldPassword, newPassword, confirmPassword } = req.body; 
    
     
    if (!oldPassword || !newPassword || !confirmPassword) { 
    return res.json({ status: 1, message: "Có field chưa được nhập" }); 
    } 
    
     
    if (newPassword !== confirmPassword) { 
    return res.json({ status: 1, message: "Mật khẩu mới và xác nhận không khớp" }); 
    } 
    
     
    // Tìm user từ database 
    const user = await UserModel.findByPk(id); 
    if (!user || user.email !== email) { 
    return res.json({ status: 1, message: "Không tìm thấy tài khoản" }); 
    } 
    
     
    // So sánh mật khẩu cũ 
    const bcrypt = require('bcryptjs'); 
    const isMatch = await bcrypt.compare(oldPassword, user.password_hash); 
    if (!isMatch) return res.json({ status: 1, message: "Mật khẩu cũ không đúng" }); 
    
     
    // Mã hóa mật khẩu mới 
    const salt = await bcrypt.genSalt(10); 
    const hashedPassword = await bcrypt.hash(newPassword, salt); 
    
     
    // Cập nhật mật khẩu 
    user.password_hash = hashedPassword; 
    await user.save(); 
    
     
    res.json({ status: 0, message: "Đổi mật khẩu thành công" }); 
    } catch (error) { 
    console.error(error); 
    res.status(500).json({ status: 1, message: "Lỗi server" }); 
    } 
    
    }); 
app.listen(port, () => {
    console.log(`Ung dung dang chay o port ${port}`);
})
    .on('error', function (err) {
        console.log(`Loi xay ra khi chay ung dung ${err}`)
    });
