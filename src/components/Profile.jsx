export default function Profile({ name, email, study }) {
  return (
    <article className="profile">
      <img src="https://via.placeholder.com/150" alt="Profilbilde" />
      
      <h3>{name}</h3>
      
      <p>
        <a href={`mailto:${email}`}>{email}</a>
      </p>
      
      <p>Studie: {study}</p>
    </article>
  )
}

    
      
        
      
      
  
