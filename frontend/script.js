const form = document.getElementById("complaintForm");
const list = document.getElementById("complaintList");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const category = document.getElementById("category").value;
  const message = document.getElementById("message").value;

  const res = await fetch("http://localhost:3000/api/complaints", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, category, message }),
  });

  const data = await res.json();
  alert(data.message);
  form.reset();
  loadComplaints();
});

async function loadComplaints() {
  const res = await fetch("http://localhost:3000/api/complaints");
  const complaints = await res.json();

  list.innerHTML = "";
  complaints.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.date.split("T")[0]} - [${item.category}] ${item.name}: ${item.message} (${item.status})`;
    list.appendChild(li);
  });
}

loadComplaints(); // Load on page start
