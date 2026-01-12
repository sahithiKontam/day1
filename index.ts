import { promises as fs } from "fs";
import * as readline from "readline";

const FILE = "notes.json"; // file name change avvadhu 

type Note = {
  id: number;
  text: string;
};

const rl = readline.createInterface({ 
  input: process.stdin,
  output: process.stdout,
});

// read notes from file
async function getNotes(): Promise<Note[]> { //return array of note objects
  try {
    const data = await fs.readFile(FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// save notes to file
async function saveNotes(notes: Note[]) {
  await fs.writeFile(FILE, JSON.stringify(notes, null, 2));
}

// add note
async function addNote(text: string) {
  const notes = await getNotes();
  notes.push({ id: notes.length + 1, text });
  await saveNotes(notes);
  console.log("Note added");
}

// read notes
async function showNotes() {
  const notes = await getNotes();
  if (notes.length === 0) {
    console.log("No notes");
    return;
  }
  notes.forEach(n => console.log(`${n.id}. ${n.text}`));
}

// delete note
async function deleteNote(id: number) {
  const notes = await getNotes();
  const newNotes = notes.filter(n => n.id !== id);
  await saveNotes(newNotes);
  console.log("Note deleted");
}

// update note
async function updateNote(id: number, newText: string) {
  const notes = await getNotes();

  const note = notes.find(n => n.id === id);

  if (!note) {
    console.log("Note not found");
    return;
  }

  note.text = newText;
  await saveNotes(notes);
  console.log("Note updated");
}


function menu() {
  console.log(`
1. Add note
2. Read notes
3. Delete note
4. Update note
5. Exit
`);
}

function start() {
  menu();
  rl.question("Choice: ", async (choice) => {
    if (choice === "1") {
      rl.question("Text: ", async (text) => {
        await addNote(text);
        start();
      });
    } 
    else if (choice === "2") {
      await showNotes();
      start();
    } 
    else if (choice === "3") {
      rl.question("Id: ", async (id) => {
        await deleteNote(Number(id));
        start();
      });
    }
    else if (choice === "4") {
         rl.question("Id: ", (id) => {
            rl.question("New text: ", async (text) => {
                await updateNote(Number(id), text);
                start();
            });
        });
    }

    else {
      rl.close();
    }
  });
}

start();
