import { useParams, useNavigate, Link } from "react-router"
const StudentDetails = (props) =>{
    const {studentId} = useParams()
    const navigate = useNavigate()

    const student = props.students.find((student)=>{
    return student._id === studentId 
    })
    if (props.isloading){
        return <p>Loading student...</p>
    }
    if (!student) {
        return <h2>Student not found.</h2>
    }

    const handleDelete = async()=> {
       await props.deleteStudent(studentId)
        navigate('/students')
    }
    return (
        <main>
        <p>{student.name}</p>
        <p>Favorite Food: {student.favoriteFood}</p>
      <p>Favorite Food: {student.favoriteEmoji}</p>
      <button onClick={handleDelete}>Delete {student.name}</button>
    <Link to={`/students/${studentId}/edit`}>Edit {student.name}</Link>
        </main>
    )
}

export default StudentDetails