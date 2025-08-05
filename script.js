const nameInput = document.getElementById('nameInput');
const phoneInput = document.getElementById('phoneInput');
const addBtn = document.getElementById('addBtn');
const updateBtn = document.getElementById('updateBtn');
const contactList = document.getElementById('contactList');

let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
let editIndex = null;

function saveContacts() {
  localStorage.setItem('contacts', JSON.stringify(contacts));
}

function renderContacts() {
  contactList.textContent = '';
  contacts.forEach((contact, index) => {
    const li = document.createElement('li');
    li.className = 'contact-item';

    const contactText = document.createElement('span');
    contactText.textContent = `${contact.name} — ${contact.phone}`;

    const actions = document.createElement('div');
    actions.className = 'contact-actions';

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => startEdit(index);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = () => deleteContact(index);

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(contactText);
    li.appendChild(actions);
    contactList.appendChild(li);
  });
}

function addContact() {
  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  if (name && phone) {
    contacts.unshift({ name, phone });
    saveContacts();
    renderContacts();
    nameInput.value = '';
    phoneInput.value = '';
  }
}

function startEdit(index) {
  const contact = contacts[index];
  nameInput.value = contact.name;
  phoneInput.value = contact.phone;
  editIndex = index;
  addBtn.style.display = 'none';
  updateBtn.style.display = 'inline-block';
}

function updateContact() {
  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  if (name && phone && editIndex !== null) {
    contacts[editIndex] = { name, phone };
    saveContacts();
    renderContacts();
    nameInput.value = '';
    phoneInput.value = '';
    addBtn.style.display = 'inline-block';
    updateBtn.style.display = 'none';
    editIndex = null;
  }
}

function deleteContact(index) {
  contacts.splice(index, 1);
  saveContacts();
  renderContacts();
}

addBtn.addEventListener('click', addContact);
updateBtn.addEventListener('click', updateContact);

renderContacts();
