document.getElementById("btnGui").addEventListener("click", ()=> { 
let data = { 
    fullname: document.getElementById("fullname").value, 
    email: document.getElementById("email").value, 
    phone: document.getElementById("phone").value, 
    message: document.getElementById("message").value 
    } 
    const url =`http://localhost:3000/api/lien_he`; 
    const opt = { 
    method:"post", 
    body: JSON.stringify(data), 
    headers: { "Content-Type":"application/json"} 
    } 
    fetch(url, opt) 
    .then(res => res.json()) 
    .then( data =>{ 
    document.getElementById("contactForm").reset(); 
     document.getElementById("thongbao").innerHTML= data.message; 
    }) 
    
    }) 
    
    // Cài đặt module nodemailer trong NodeJS để gửi mail: 
    
    // Trong folder ứng dụng NodeJS, chạy lệnh : npm install nodemailer 
    
    // Tạo route trong ứng dụng NodeJS: 
    
    app.post( "/api/lien_he", (req, res)=>{ 
    const data = req.body; 
    const nodemailer = require('nodemailer'); 
    const transporter = nodemailer.createTransport({ 
    service: 'gmail', 
    auth: { user: 'emailcủabạn',pass: 'mrih ugic tsfb jlfc ' }, 
    tls: { rejectUnauthorized: false  } 
    }); 
    const noidungthu = ` 
    <h3>Liên hệ từ khách hàng</h3> 
    <p>Họ tên khách hàng : ${data.fullname}</p>  
    <p>Email khách hàng : ${data.email}</p> 
    <p>Điện thoại khách hàng : ${data.phone}</p>   
    <p>Nội dung liên hệ : <br>${data.message}</p>  
    `; 
    const mailOptions = { 
    from: 'emailcuaban', 
    to: 'emailcủabạn', 
    subject: 'Liên hệ từ khách hàng', 
    html: noidungthu, 
    } ; 
    transporter.sendMail(mailOptions, function(error, info){ 
    if (error) console.log(error);  
    console.log('Đã gửi mail: ' + info.response); 
    res.json({message:"Đã gửi mail xong"}); 
    }); 
    
    }) 