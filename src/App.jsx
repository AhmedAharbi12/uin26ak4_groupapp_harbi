import { client } from "./sanityClient";
import { useEffect, useState } from "react";
import "./App.css";
import Profile from "./components/Profile";

export default function App() {

  const [members, setMembers] = useState([]);
  const [arbeidskrav, setArbeidskrav] = useState([]);

  useEffect(() => {
    client
      .fetch(`*[_type == "member"]`)
      .then((data) => setMembers(data))
      .catch(console.error);

    client
      .fetch(`*[_type == "arbeidskrav"]`)
      .then((data) => setArbeidskrav(data))
      .catch(console.error);
  }, []);

  return (
    <main>
      <header>
        <h1>Gruppe 1</h1>
      </header>

      <section>
        <h2>Medlemmer</h2>

        {members.map((m) => (
          <Profile
            key={m._id}
            name={m.name}
            email={m.email}
            study={m.study}
          />
        ))}

      </section>

      <section>
        <h2>Arbeidskrav</h2>

        {arbeidskrav.map((a) => (
          <article key={a._id}>
            <h3>{a.title}</h3>
            <p>{a.description}</p>
          </article>
        ))}

      </section>
    </main>
  );
}
