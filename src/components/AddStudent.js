import  { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddStudent = () => {
    const [student, setStudent] = useState({
        name: '',
        email: '',
        course: ''
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    const saveStudent = async (e) => {
        e.preventDefault();
        await axios.post('http://localhost:8080/api/students', student);
        navigate('/');
    };

    return (
        <div className="container mt-4">
            <h2>Add Student</h2>
            <form onSubmit={saveStudent}>
                <div className="mb-3">
                    <label>Name</label>
                    <input type="text" className="form-control" name="name" value={student.name} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label>Email</label>
                    <input type="email" className="form-control" name="email" value={student.email} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label>Course</label>
                    <input type="text" className="form-control" name="course" value={student.course} onChange={handleChange} required />
                </div>
                <button className="btn btn-success">Save</button>
            </form>
        </div>
    );
};

export default AddStudent;
