import  { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const EditStudent = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [student, setStudent] = useState({
        name: '',
        email: '',
        course: ''
    });

    useEffect(() => {
        axios.get(`http://localhost:8080/api/students/${id}`)
            .then(res => setStudent(res.data));
    }, [id]);

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    const updateStudent = async (e) => {
        e.preventDefault();
        await axios.put(`http://localhost:8080/api/students/${id}`, student);
        navigate('/');
    };

    return (
        <div className="container mt-4">
            <h2>Edit Student</h2>
            <form onSubmit={updateStudent}>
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
                <button className="btn btn-primary">Update</button>
            </form>
        </div>
    );
};

export default EditStudent;
