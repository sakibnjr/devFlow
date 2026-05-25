import { useState } from "react";

export default function Notes() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  function addNote(e) {
    e.preventDefault();

    const newNote = {
      id: crypto.randomUUID(),
      text: note,
    };
    setNotes([...notes, newNote]);
    setNote("");
  }

  return (
    <section className="py-4 text-center ">
      <p className="bg-rose-50 text-rose-500 inline px-4 py-1 rounded-xl text-center">
        Manage your notes here
      </p>

      <form className="text-left mt-10 px-10 flex gap-10" onSubmit={addNote}>
        <input
          type="text"
          className="border-2 border-rose-100 rounded-md px-4 h-20 w-full focus:border-rose-500"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <button className="bg-rose-500 text-white px-6 py-2 rounded-md">
          Add
        </button>
      </form>

      <div className="px-10 grid grid-cols-4 gap-4 mt-10">
        {notes &&
          notes.map((n) => (
            <div key={n.id} className="border-2">
              {n.text}
            </div>
          ))}
      </div>
    </section>
  );
}
