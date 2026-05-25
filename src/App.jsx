import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./Hero";
import Footer from "./components/Footer";
import Todo from "./Todo";
import Dashboard from "./Dashboard";
import Notes from "./Notes";
import Pomodoro from "./Pomodoro";

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col w-4/5 min-h-screen mx-auto pt-10">
        <div className="flex gap-10 flex-1 ">
          <Navbar />
          <main className="border-2 border-rose-500 rounded-md w-full">
            <Routes>
              <Route path="/" element={<Hero />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/todos" element={<Todo />} />
              <Route path="/notes" element={<Notes />} />
              <Route path="/pomodoro" element={<Pomodoro />} />
            </Routes>
          </main>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
