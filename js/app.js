const modal = document.getElementById("modal");
const openBtn = document.getElementById("openModalBtn");
const closeBtn = document.getElementById("closeBtn");
const submitBtn = document.getElementById("submitBtn");
const tableBody = document.querySelector("#userTable tbody");

openBtn.onclick = () => modal.style.display = "block";
closeBtn.onclick = () => modal.style.display = "none";

submitBtn.onclick = () => {
  const username = document.getElementById("username").value;
  const fullname = document.getElementById("fullname").value;
  const email = document.getElementById("email").value;

  if (!username || !fullname || !email) return;

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${username}</td>
    <td>${fullname}</td>
    <td>${email}</td>
  `;
  tableBody.appendChild(row);

  // Clear form
  document.getElementById("username").value = "";
  document.getElementById("fullname").value = "";
  document.getElementById("email").value = "";

  // Close modal
  modal.style.display = "none";
};
