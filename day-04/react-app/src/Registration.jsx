import { useState } from "react";



function Registration() {

  const [student, setStudent] = useState(
    {
      name: "",
      email: "",
      department: "",
      yearOfStudy: 0
    }
  )

  function handleChange(e) {
    setStudent(
      {
        ...student,
        [e.target.name]: e.target.value
      }
    )
  }

  function handleSumbit(e) {
    e.preventDefault();
    console.log("Form submitted!");
  }

  return (
    <>
      <form onSubmit={handleSumbit}>
        <input type="text"
          label="name"
          name="name"
          value={student.name}
          onChange={handleChange} />
        <input type="email"
          label="email"
          name="email"
          value={student.email}
          onChange={handleChange} />
        <input type="text"
          label="dept"
          name="department"
          value={student.department}
          onChange={handleChange} />
        <input type="number"
          label="year of study"
          name="yearOfStudy"
          value={student.yearOfStudy}
          onChange={handleChange} />
          
        <button type = "submit" onClick={(e)=>handleSubmit(e)}>Register</button>
      </form>

      <h1>Name : {student.name}</h1>
      <h2>Email : {student.email}</h2>
      <h2>Department : {student.department}</h2>
      <h2>Year Of Study : {student.yearOfStudy}</h2>
    </>
  )

}

export default Registration;