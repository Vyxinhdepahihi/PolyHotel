const url = `http://localhost:3000/api/room_types`; 

const kq_loai_phong = await fetch(url); 

const loai_phong_arr = await kq_loai_phong.json(); 

 

//hiện các loại phòng trong tag select 

const select_loai_phong= document.getElementById('select_loai_phong'); 

select_loai_phong.innerHTML=`<option value="-1">Chọn loại phòng</option>`; 

loai_phong_arr.forEach( loai => {  
 select_loai_phong.innerHTML+=` 
 <option value="${loai.id}">${loai.name}</option>`; 

}) 

 

//hiện các dịch vụ bổ sung 

const urlService = `http://localhost:3000/api/services`; 

const kqService = await fetch(urlService); 

const serviceArr = await kqService.json(); 

const div_dich_vu_bo_sung= document.getElementById('div_dich_vu_bo_sung'); 

serviceArr.forEach( service => {  
 div_dich_vu_bo_sung.innerHTML+=` 
 <div class="form-check col-md-6"> 
 <input class="form-check-input" type="checkbox" value="${service.id}" id="spa"> 
 <label class="form-check-label">${service.name}</label> 
 </div>`; 

}) 