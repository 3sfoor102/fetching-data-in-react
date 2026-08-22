import { useState } from "react"
import { useParams, useNavigate } from "react-router"

const UpdateForm = (props) => {

const {studentId} = useParams()
const navigate = useNavigate()
const studentToEdit = props.students.find((student)=>{
    return student._id === studentId
})



    const initialState = {
        name: studentToEdit.name,
        favoriteFood: studentToEdit.favoriteFood,
        favoriteEmoji: studentToEdit.favoriteEmoji,
    }

    const [formData, setFormData] = useState(initialState)
    const handleChange = (event) => {
        setFormData({...formData, [event.target.name]: event.target.value})
        

    }

    const handleSubmit = (event) => {
        event.preventDefault()
        props.updateStudent(studentId, formData)
        navigate('/students')

    }



    return (
        <main>
            <h2>Edit a Student</h2>

            <form onSubmit={handleSubmit}>
                Name:
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                Favorite food:
                <input
                    type="text"
                    name="favoriteFood"
                    value={formData.favoriteFood}
                    onChange={handleChange}
                />

                Favorite emoji:
                <input
                    type="text"
                    name="favoriteEmoji"
                    value={formData.favoriteEmoji}
                    onChange={handleChange}
                />

                <button type="submit">Edit Student</button>
            </form>
        </main>

    )
}

export default UpdateForm