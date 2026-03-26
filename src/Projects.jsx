import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function Projects() {
  const [repos, setRepos] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("https://api.github.com/users/chanrachory/repos")
      .then((res) => setRepos(res.data));
  }, []);

  const filtered = repos.filter((repo) =>
    repo.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="py-10 px-6">
      <h2 className="text-3xl font-bold text-center mb-6">📂 Projects</h2>

      <input
        type="text"
        placeholder="Search project..."
        className="w-full mb-6 p-3 rounded bg-gray-800 text-white"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid md:grid-cols-3 gap-6">
        {filtered.slice(0, 6).map((repo) => (
          <motion.div
            key={repo.id}
            className="p-5 rounded-xl backdrop-blur-lg bg-white/10 border border-white/20"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="text-xl font-bold">{repo.name}</h3>
            <p className="text-gray-400">{repo.description}</p>
            <a href={repo.html_url} target="_blank" className="text-green-400">
              View →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}