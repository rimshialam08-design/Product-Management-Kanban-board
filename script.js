const CONFIG = {
    storageKey: "save_board",
    title: "Product Management",
    namePlaceholder: "Enter Task",
    searchPlaceholder: "Enter Search",
    tagLabel: "Priority",
    tags: ["High", "Medium", "Low"],
    columns: {
        col1: "To Do",
        col2: "In Progress",
        col3: "Done"
    }
};

let items = JSON.parse(localStorage.getItem(CONFIG.storageKey)) || [];

function initBoard(){
    document.title = CONFIG.title;
    document.getElementById("appTitle").textContent = CONFIG.title;
    document.getElementById("itemName").placeholder = CONFIG.namePlaceholder;
    document.getElementById("search").placeholder = CONFIG.searchPlaceholder;

    const tagSelect = document.getElementById("itemTag");
    tagSelect.innerHTML =`<option value="" disabled selected>${CONFIG.tagLabel}</option>` +
    CONFIG.tags.map(t => `<option value="${t}">${t}</option>`).join("");

    document.getElementById("col1Title").textContent = CONFIG.columns.col1;
    document.getElementById("col2Title").textContent = CONFIG.columns.col2;
    document.getElementById("col3Title").textContent = CONFIG.columns.col3;
}

function save(){
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(items));
    render();
}

// Create
function addItem(){
    const nameInput = document.getElementById("itemName");
    const tagInput = document.getElementById("itemTag");
    const name = nameInput.value.trim();

    if (!name) return;

    items.push({
        id: Date.now(),
        name: name,
        tag: tagInput.value,
        status: "col1"
    });

    nameInput.value = "";
    save();
}

// Read
function render(){
    const search = document.getElementById("search").value.toLowerCase();

    document.getElementById("col1").innerHTML = "";
    document.getElementById("col2").innerHTML = "";
    document.getElementById("col3").innerHTML = "";

    items
        .filter(item =>
            item.name.toLowerCase().includes(search) || item.tag.toLowerCase().includes(search)
        )
        .forEach(item => {
            const target = document.getElementById(item.status) || document.getElementById("col1");
            target.innerHTML += `
                <div class="card ${item.tag}"
                     draggable="true"
                     ondragstart="drag(event, ${item.id})">
                    <strong>${item.name}</strong>
                    <br>
                    ${CONFIG.tagLabel}: ${item.tag}
                    <div class="card-actions">
                        <button type="button" onclick="editItem(${item.id})">Edit</button>
                        <button type="button" onclick="deleteItem(${item.id})">Delete</button>
                    </div>
                </div>`;
        });
}

// Update
function editItem(id){
    const item = items.find(i => i.id == id);
    if (!item) return;

    const nextName = prompt("Update name:", item.name);
    if (nextName !== null && nextName.trim()) {
        item.name = nextName.trim();
    }

    const nextTag = prompt(`Update ${CONFIG.tagLabel} (${CONFIG.tags.join(", ")}):`, item.tag);
    if (nextTag !== null && nextTag.trim()) {
        item.tag = nextTag.trim();
    }

    save();
}

// Delete
function deleteItem(id){
    items = items.filter(i => i.id != id);
    save();
}

// Drag and drop
function drag(event, id){
    event.dataTransfer.setData("id", id);
}

function allowDrop(event){
    event.preventDefault();
}

function drop(event, status){
    event.preventDefault();
    const id = event.dataTransfer.getData("id");
    const item = items.find(i => i.id == id);

    if (item){
        item.status = status;
        save();
    }
}

initBoard();
render();