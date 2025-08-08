import './App.css';
import { useParams } from 'react-router-dom';


function TeacherComponent() {
    const { id } = useParams();

    const TEACHERS = [
        {names: "Kalisa", age: 30, email: "kalisa@gamil.com", id: 2},
        {names: "Paul", age: 42, email: "paul@gamil.com", id: 3},
        {names: "Manzi", age: 12, email: "manzi@gamil.com", id: 4},
        {names: "Cyusa", age: 28, email: "cyusa@gamil.com", id: 5},
        {names: "John", age: 43, email: "john@gamil.com", id: 6},
        {names: "Deo", age: 50, email: "deo@gamil.com", id: 7},
        {names: "Issa", age: 21, email: "issa@gamil.com", id: 8},
        {names: "Mugabo", age: 41, email: "mugabo@gamil.com", id: 9},
    ];

    const foundTeacher = TEACHERS.find(teacherData => {
        return teacherData.id == id
    });

    console.log(foundTeacher);
    return (
        <>
            <main>
                <h2>WELCOME TO TEACHERS COMPONENT</h2>
                <p>Page: Teacher ID Selected is: <b>{id}</b> </p>
            </main>

            <main>
                <h3>{foundTeacher ? `Teacher with id '${id}' is Found` : `There is no teacher with such id '${id}'`}</h3>
                <menu>
                    {foundTeacher ? <p>NAMES: {foundTeacher.names}, ID: {foundTeacher.id}, EMAIL: {foundTeacher.email}, AGE: {foundTeacher.age}</p> :
                        ''
                    }
                </menu>
            </main>

            <h2>All Teachers Available</h2>

            {TEACHERS.map(function(teacherData, index) {
                return <p key={index}>{teacherData.id} | {teacherData.names} | {teacherData.email} | {teacherData.age}</p>
            })}
        </>
    )
}

export default TeacherComponent;
