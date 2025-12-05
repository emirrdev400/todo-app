let todos = JSON.parse(localStorage.getItem("todos")) || [];


const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

addBtn.addEventListener("click", ()  => {
    const value = input.value.trim();
    if(value === ""){
        alert("İnput boş olamaz");
    }else{
        // li etiketi oluşturuldu
        const li = document.createElement("li");
        li.textContent = value

        todos.push(input.value);
        localStorage.setItem("todos", JSON.stringify(todos));


        // Tamamlandı Butonu Oluşturuldu
        
        const doneBtn = document.createElement("button");
        doneBtn.className = "doneBtn"
        doneBtn.textContent = "Tamamlandı";
        doneBtn.addEventListener("click", () => {
            li.style.textDecoration = "line-through";
        todos.push(input.value);
        localStorage.setItem("todos", JSON.stringify(todos));
        })

        // Sil Butonu Oluşturuldu
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "deleteBtn"
        deleteBtn.textContent = "Sil"
        deleteBtn.addEventListener("click",() => {
            todoList.removeChild(li);

        })



        // Elemanları Birleştir
        li.appendChild(doneBtn);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    }
})

if (alldeleteBtn){
    alldeleteBtn.addEventListener("click", () => {
        todoList.innerHTML = ""
    })

    
}
// Sayfa açıldığında görevleri geri yükle
window.onload = () => {
    todos.forEach(item => addTodoToUI(item));
};


// ziyaretçi sayısını al, yoksa 0 yap
let count = localStorage.getItem("visitorCount");

if(!count){
    count = 0;
}

// siteye girildiğinde 1 artır
count++;
localStorage.setItem("visitorCount", count);

// ekrana yaz
document.getElementById("visitorCount").textContent = "Site'nin görüntülenme sayısı: " + count;


// GÜVENLİK YAPAY ZEKA EKLEDİ
function encrypt(data){
    return btoa(JSON.stringify(data)); // base64 şifre
}

function decrypt(data){
    return JSON.parse(atob(data));
}

// kaydetme
localStorage.setItem("todos", encrypt(todos));

// okuma
let stored = localStorage.getItem("todos");
if(stored) todos = decrypt(stored);


