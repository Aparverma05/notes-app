const apiUrl = "/api/notes";

async function fetchNotes() {
  const res = await fetch(apiUrl);
  const notes = await res.json();

  const notesDiv = document.getElementById("notes");
  notesDiv.innerHTML = "";

  notes.forEach(note => {
    notesDiv.innerHTML += `
      <div class="note">
        <h3>${note.title} ${note.isPinned ? "📌" : ""}</h3>
        <p>${note.content}</p>
        <button onclick="togglePin('${note._id}', ${note.isPinned})">
          ${note.isPinned ? "Unpin" : "Pin"}
        </button>
        <button onclick="deleteNote('${note._id}')">Delete</button>
      </div>
    `;
  });
}

async function addNote() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content })
  });

  fetchNotes();
}

async function deleteNote(id) {
  await fetch(`${apiUrl}/${id}`, {
    method: "DELETE"
  });

  fetchNotes();
}

async function togglePin(id, currentStatus) {
  await fetch(`${apiUrl}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ isPinned: !currentStatus })
  });

  fetchNotes();
}

fetchNotes();