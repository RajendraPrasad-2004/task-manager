const API = "http://localhost:5000";

async function loadTasks() {
  const res = await fetch(`${API}/tasks`);
  const data = await res.json();

  document.getElementById("list").innerHTML =
    data.map(t => `<li>${t.title}</li>`).join("");
}

async function addTask() {
  const title = document.getElementById("task").value;

  await fetch(`${API}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title })
  });

  loadTasks();
}

loadTasks();