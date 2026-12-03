
function ProfileCard({name, role, skills}) {
  return (
    <div>
        <h1>Name : {name}</h1>
        <h2>Role : {role}</h2>
        <h3>Skills </h3>
        <ul>
            {skills.map(skill=>(
                <li key = {skill}>{skill}</li>
            ))}
        </ul>
        <br />
        <br />
    </div>
  )
}

export default ProfileCard