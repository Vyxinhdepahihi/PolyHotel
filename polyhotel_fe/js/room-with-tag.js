//room-with-tag.js 

const params  = new URLSearchParams(location.search) 

const tag = params.get("tag")  

const roomList = document.getElementById('room-list'); 

const pagination = document.getElementById('pagination'); 

const urlRoomInTag = `http://localhost:3000/api/rooms_with_tag/${tag}`; 

const kq_rooms = await fetch(urlRoomInTag); 

const rooms = await kq_rooms.json(); 

console.log(rooms, urlRoomInTag); 

// Cấu hình phân trang 

const roomsPerPage = 4; 

let currentPage = 1; 

const totalPages = Math.ceil(rooms.length / roomsPerPage); 

 

// Hiển thị danh sách phòng cho một trang 

function displayRooms(page) { 

roomList.innerHTML = '';  

const start = (page - 1) * roomsPerPage; 

const end = start + roomsPerPage; 

const roomsToShow = rooms.slice(start, end); 

 

roomsToShow.forEach(room => { 
roomList.innerHTML += ` 
<div class="col-md-3 mb-4"> 
<div class="card h-100"> 
<img src="${room.image_url}" class="card-img-top" alt="Phòng ${room.name}"> 
<div class="card-body"> 
<h5 class="card-title">Phòng ${room.name}</h5> 
<p class="card-text">Tags: ${room.tags}</p> 
</div> 
</div> 
</div> 
`; 

}); 

} 

 

// Tạo các nút phân trang 

function setupPagination() { 

pagination.innerHTML = ''; // xóa hết code hiện lại 

 

for (let i = 1; i <= totalPages; i++) { 
const li = document.createElement('li'); 
li.className = `page-item ${i === currentPage ? 'active' : ''}`; 
li.innerHTML = `<a class="page-link" href="#">${i}</a>`; 
li.addEventListener('click', (e) => { 
e.preventDefault(); 
currentPage = i; 
displayRooms(currentPage); 
setupPagination(); 
}); 
pagination.appendChild(li); 

} 

} 

 

displayRooms(currentPage); 

setupPagination(); 

 

document.getElementById("room_in_tag").innerHTML= tag; 

// Nâng cấp route rooms_with_tag bên phía server NodeJS: 

// Mở ứng dụng NodeJS phía backEnd, đến route rooms_with_tag  xóa hết và code lại  để được như sau (bổ sung thêm tags của từng room) : 

app.get("/api/rooms_with_tag/:tag", async(req, res) =>{ 
let tag = req.params.tag 
const sql = ` 
SELECT rooms.id, rooms.name, rooms.image_url, GROUP_CONCAT(tags.name SEPARATOR ', ') AS tags 
FROM rooms, room_tags, tags 
WHERE rooms.id = room_tags.room_id AND room_tags.tag_id = tags.id  
AND rooms.is_visible = 1  AND tags.name= '${tag}' 
GROUP BY rooms.id, rooms.name, rooms.image_url  
ORDER BY rooms.updatedAt DESC 
`; 
const [data_arr] = await db.query(sql); 
res.json(data_arr); 

}) 