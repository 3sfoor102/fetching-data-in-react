import { useParams } from "react-router"
const StudentDetails = (props) =>{
    const {studentId} = useParams()

    const student = props.students.find((student)=>{
       return  student.id === Number(studentId)
    })
    if (props.isloading){
        return <p>Loading student...</p>
    }
    if (!student) {
        return <h2>Student not found.</h2>
    }
    return (
        <main>
        <p>{student.name}</p>
        <p>Favorite Food: {student.favoriteFood}</p>
      <p>Favorite Food: {student.favoriteEmoji}</p>
        </main>
    )
}

export default StudentDetails