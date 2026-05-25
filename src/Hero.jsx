import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="text-center space-y-16 py-4">
      <p className="bg-rose-50 text-rose-500 inline px-4 py-1 rounded-xl">
        Welcome to devFlow
      </p>
      <h1 className="text-4xl mt-16">Build. Track. Focus. Repeat</h1>
      <p className="text-slate-800 text-lg">
        A modern productivity dashboard for developers to manage tasks, notes,
        and focus sessions — all in one place.
      </p>

      <div className="flex gap-10 justify-center">
        <Link to="/about">
          <button className="bg-black text-white px-6 py-2 rounded-md">
            Learn More
          </button>
        </Link>

        <Link to="/dashboard">
          <button className="bg-rose-500 text-white px-6 py-2 rounded-md">
            View Dashboard
          </button>
        </Link>
      </div>
    </section>
  );
}
