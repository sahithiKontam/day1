"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = require("fs");
const readline = require("readline");
const FILE = "notes.json"; // file name change avvadhu 
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
// read notes from file
function getNotes() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const data = yield fs_1.promises.readFile(FILE, "utf-8");
            return JSON.parse(data);
        }
        catch (_a) {
            return [];
        }
    });
}
// save notes to file
function saveNotes(notes) {
    return __awaiter(this, void 0, void 0, function* () {
        yield fs_1.promises.writeFile(FILE, JSON.stringify(notes, null, 2));
    });
}
// add note
function addNote(text) {
    return __awaiter(this, void 0, void 0, function* () {
        const notes = yield getNotes();
        notes.push({ id: notes.length + 1, text });
        yield saveNotes(notes);
        console.log("Note added");
    });
}
// read notes
function showNotes() {
    return __awaiter(this, void 0, void 0, function* () {
        const notes = yield getNotes();
        if (notes.length === 0) {
            console.log("No notes");
            return;
        }
        notes.forEach(n => console.log(`${n.id}. ${n.text}`));
    });
}
// delete note
function deleteNote(id) {
    return __awaiter(this, void 0, void 0, function* () {
        const notes = yield getNotes();
        const newNotes = notes.filter(n => n.id !== id);
        yield saveNotes(newNotes);
        console.log("Note deleted");
    });
}
// update note
function updateNote(id, newText) {
    return __awaiter(this, void 0, void 0, function* () {
        const notes = yield getNotes();
        const note = notes.find(n => n.id === id);
        if (!note) {
            console.log("Note not found");
            return;
        }
        note.text = newText;
        yield saveNotes(notes);
        console.log("Note updated");
    });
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
    rl.question("Choice: ", (choice) => __awaiter(this, void 0, void 0, function* () {
        if (choice === "1") {
            rl.question("Text: ", (text) => __awaiter(this, void 0, void 0, function* () {
                yield addNote(text);
                start();
            }));
        }
        else if (choice === "2") {
            yield showNotes();
            start();
        }
        else if (choice === "3") {
            rl.question("Id: ", (id) => __awaiter(this, void 0, void 0, function* () {
                yield deleteNote(Number(id));
                start();
            }));
        }
        else if (choice === "4") {
            rl.question("Id: ", (id) => {
                rl.question("New text: ", (text) => __awaiter(this, void 0, void 0, function* () {
                    yield updateNote(Number(id), text);
                    start();
                }));
            });
        }
        else {
            rl.close();
        }
    }));
}
start();
