// src/App.jsx

import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router'
import * as studentService from './services/students'
import NavBar from './components/NavBar'
import StudentDetails from './pages/StudentDetails'
import StudentForm from './pages/StudentForm'
import StudentList from './pages/StudentList'
import { Button } from 'antd'
import Home from './pages/Home'
import { Layout, Typography } from 'antd'
import './App.css'
import UpdateForm from './pages/UpdateForm'


const App = () => {
  const [students, setStudents] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const fetchAllStudents = async () => {
      try {
        const studentsData = await studentService.index()
        setStudents(studentsData)
      } catch (error) {
        setErrorMessage(error.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchAllStudents()
  }, [])

  const addStudent = async (formData) => {
    console.log(formData);
    
    const newStudent = await studentService.create(formData)
    console.log(newStudent);
    
    setStudents([...students, newStudent])
  }

  const deleteStudent = async (studentId) => {
    await studentService.deleteStudent(studentId)
    const filteredStudents = students.filter((student)=> student._id !== studentId)
    setStudents(filteredStudents)
  }

  const updateStudent = async (studentId, formData) => {
    const updatedStudent = await studentService.update(studentId, formData)
    const updatedStudentsArray = students.map((student)=>{
      return student._id === studentId ? updateStudent: student
    })
    setStudents(updatedStudentsArray)
  }

  return (
    <>

      <h1>Student Directory</h1>
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={<Home/>}
        />
        <Route
          path="/students"
          element={(
            <StudentList
              students={students}
              isLoading={isLoading}
              errorMessage={errorMessage}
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
              errorMessage={errorMessage}
              deleteStudent={deleteStudent}
            />
          )}
        />
        <Route path="*" element={<h2>Page not found</h2>} />
      <Route
      path='/students/:studentId/edit'
      element={<UpdateForm students={students} updateStudent={updateStudent}/>}
      />
      </Routes>
    </>
    
  )
}

export default App
