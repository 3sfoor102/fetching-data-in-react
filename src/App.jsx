// src/App.jsx

import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router'
import * as studentService from './services/students'
import NavBar from './components/NavBar'
import StudentDetails from './pages/StudentDetails'
import StudentForm from './pages/StudentForm'
import StudentList from './pages/StudentList'

const App = () => {
  const [students, setStudents] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchAllStudents = async () => {
      try {
        const studentsData = await studentService.index()
        setStudents(studentsData)
      } catch (error) {
        console.log(error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchAllStudents()
  }, [])

  const addStudent = async (formData) => {
    const newStudent = await studentService.create(formData)
    setStudents([...students, newStudent])
  }

  return (
    <>
      <h1>Student Directory</h1>
      <NavBar />

      <Routes>
        <Route
          path="/"
          element={<h2>Welcome to the Student Directory</h2>}
        />
        <Route
          path="/students"
          element={(
            <StudentList
              students={students}
              isLoading={isLoading}
            />
          )}
        />
        <Route
          path="/students/new"
          element={<StudentForm addStudent={addStudent} />}
        />
        <Route
          path="/students/:studentId"
          element={(
            <StudentDetails
              students={students}
              isLoading={isLoading}
            />
          )}
        />
        <Route path="*" element={<h2>Page not found</h2>} />
      </Routes>
    </>
  )
}

export default App
