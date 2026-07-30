import { Link } from "react-router"
const StudentList = ({students}) =>{
    return (
    <main>
        Student List
        {students.map((student)=>(
      <>
      <h3>
        <Link to={`/students/${student.id}`}>
        {student.name}
        </Link>
        </h3>
      <p>Favorite Food: {student.favoriteFood}</p>
      <p>Favorite Food: {student.favoriteEmoji}</p>
      </>
  ))}

    </main>
    )
}

export default StudentList