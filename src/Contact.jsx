import { FaGithub, FaTelegram } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="text-center py-10">
      <h2 className="text-2xl font-bold mb-4">📫 Contact</h2>

      <div className="flex justify-center gap-6 text-2xl">
        <a href="https://github.com/chanrachory"><FaGithub /></a>
        <a href="https://t.me/Chanra_APL"><FaTelegram /></a>
      </div>
    </section>
  );
}