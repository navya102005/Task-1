const notesContainer = document.getElementById("notesContainer");

function loadNotes() {
    const notes =
        JSON.parse(localStorage.getItem("notes")) || [];

    notesContainer.innerHTML = "";

    if (notes.length === 0) {
        notesContainer.innerHTML =
            `<p class="empty">No notes yet.</p>`;
        return;
    }

    notes.forEach((note, index) => {
        const noteCard = document.createElement("div");
        noteCard.classList.add("note-card");

        noteCard.innerHTML = `
            <div class="note-text">${note}</div>
            <button class="delete-btn"
            onclick="deleteNote(${index})">
                Delete
            </button>
        `;

        notesContainer.appendChild(noteCard);
    });
}

function saveNote() {
    const input =
        document.getElementById("noteInput");

    const note = input.value.trim();

    if (!note) {
        alert("Please write a note!");
        return;
    }

    const notes =
        JSON.parse(localStorage.getItem("notes")) || [];

    notes.unshift(note);

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

    input.value = "";

    loadNotes();
}

function deleteNote(index) {
    const notes =
        JSON.parse(localStorage.getItem("notes")) || [];

    notes.splice(index, 1);

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

    loadNotes();
}

loadNotes();