const noteInput = document.getElementById("note-input");
const addNoteBtn = document.getElementById("add-note-btn");
const notesContainer = document.getElementById("notes-container");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
    notesContainer.innerHTML = "";

    notes.forEach((note) => {
        const noteCard = document.createElement("div");
        noteCard.classList.add("note-card");

        const noteText = document.createElement("p");
        noteText.textContent = note.text;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.addEventListener("click", () => {
            deleteNote(note.id);
        });

        noteCard.appendChild(noteText);
        noteCard.appendChild(deleteBtn);
        notesContainer.appendChild(noteCard);
    });
}

function addNote() {
    const noteText = noteInput.value.trim();

    if (noteText === "") {
        return;
    }

    const newNote = {
        id: Date.now(),
        text: noteText
    };

    notes.push(newNote);
    saveNotes();
    renderNotes();
    noteInput.value = "";
}

function deleteNote(id) {
    notes = notes.filter((note) => note.id !== id);
    saveNotes();
    renderNotes();
}

addNoteBtn.addEventListener("click", addNote);

renderNotes();