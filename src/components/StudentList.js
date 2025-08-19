import  { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const StudentList = () => {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        const res = await axios.get('http://localhost:8080/api/students');
        setStudents(res.data);
    };

    const deleteStudent = async (id) => {
        await axios.delete(`http://localhost:8080/api/students/${id}`);
        fetchStudents(); // refresh list
    };

    return (
        <div className="container mt-4">
            <h2>Student List</h2>
            <Link className="btn btn-primary mb-3" to="/add">Add Student</Link>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.course}</td>
                            <td>
                                <Link className="btn btn-sm btn-info me-2" to={`/edit/${student.id}`}>Edit</Link>
                                <button className="btn btn-sm btn-danger" onClick={() => deleteStudent(student.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default StudentList;
