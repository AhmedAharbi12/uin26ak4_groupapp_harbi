import bilde from "../assets/avatar-3.png";

export default function Ahmed() {
  return (
    <article>
      <img src={bilde} alt="profilbilde" width="150" />

      <h3>Ahmed Harbi</h3>
      <a href="mailto:ahmed@email.com">ahmed@email.com</a>
      <p>Studie: Informasjonssystemer</p>
    </article>
  );
}