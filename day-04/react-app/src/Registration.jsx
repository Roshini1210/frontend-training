import { useState } from "react";



function Registration() {

  const emptyStudent = {
      name: "",
      email: "",
      department: "",
      yearOfStudy: ""
    }
  const [newStudent, setNewStudent] = useState(emptyStudent)

  const [students, setStudents] = useState([])


  function handleChange(e) {
    setNewStudent(
      {
        ...newStudent,
        [e.target.name]: e.target.value
      }
    )
  }

  function handleSubmit(e) {
    e.preventDefault();
    setStudents(prevStudents =>
      [...prevStudents, newStudent]
    )
    setNewStudent(emptyStudent)
    console.log("Form submitted!");
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name : </label>
        <input type="text"
          id = "name"
          name="name"
          value={newStudent.name}
          onChange={handleChange} />
        <br />

        <label htmlFor="email">Email : </label>
        <input type="email"
          id = "email"
          name="email"
          value={newStudent.email}
          onChange={handleChange} />
        <br />

        <label htmlFor="department">Department : </label>
        <input type="text"
          id = "department"
          name="department"
          value={newStudent.department}
          onChange={handleChange} />
        <br />

        <label htmlFor="yearOfStudy">Year of Study</label>
        <input type="number"
          id = "yearOfStudy"
          name="yearOfStudy"
          value={newStudent.yearOfStudy}
          onChange={handleChange} />

        <button type="submit" >Register</button>
      </form>

      
        {students.map((stud,index)=>
         (
          <div key = {index}>
            <h1>Name : {stud.name}</h1>
            <h2>Email : {stud.email}</h2>
            <h2>Department : {stud.department}</h2>
            <h2>Year Of Study : {stud.yearOfStudy}</h2>
         </div>
         ))
      }

    </>
  )

}

export default Registration;