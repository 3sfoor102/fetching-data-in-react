import { Link } from "react-router"
import { Spin, Alert, Card, Empty, Flex, Typography } from "antd"
const {Paragraph, Title} = Typography


const StudentList = ({students}) =>{

    if (students.isLoading) {
        <div className="page-center">
            <Spin size="large"/>
        </div>
    }

    if (students.errorMessage) {
        return (
            <Alert
            type="error"
            showIcon
            title='Student could not be loaded'
            description={students.errorMessage}
            />
        )
    }
    

    return (
    <main>
        Student List
        {students.map((student)=>(
      <>
      <h3>
        <Link to={`/students/${student._id}`}>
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