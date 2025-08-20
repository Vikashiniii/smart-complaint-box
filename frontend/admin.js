const adminList = document.getElementById("adminComplaintList");

async function loadComplaints() {
  const res = await fetch("http://localhost:3000/api/complaints");
  const complaints = await res.json();

  adminList.innerHTML = "";
  complaints.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${item.name}</strong> [${item.category}] - ${item.message}
      <br><small>${item.date.split("T")[0]}</small><br>
      <em>Status: ${item.status}</em>
      ${item.status !== "Resolved" ? `<button onclick="markResolved(${item.id})">Mark as Resolved</button>` : ""}
    `;
    adminList.appendChild(li);
  });
}

async function markResolved(id) {
  const res = await fetch(`http://localhost:3000/api/complaints/${id}`, {
    method: "PUT"
  });

  const data = await res.json();
  alert(data.message);
  loadComplaints();
}

loadComplaints();
