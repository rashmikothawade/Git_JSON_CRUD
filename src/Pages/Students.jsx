import axios from "axios"
import { useEffect, useState } from "react"
import './student.css'
import { useNavigate } from "react-router-dom";

function Students() {

    let navigate=useNavigate();

    let [students, setStudents] = useState([]);
        useEffect(()=>{getAllStudent()},[]);
    function getAllStudent(){
        axios.get('http://localhost:3000/students')
            .then((res) => {
                // console.log(res)
                setStudents(res.data);
            })
            .catch((errors) => console.log(errors))

    }


    // function getAllStudent() {
    //     axios.get('http://localhost:3000/students')
    //         .then((res) => {
    //             console.log(res)
    //             setStudents(res.data);
    //         })
    //         .catch((errors) => console.log(errors))
    // }

//  async function getAllStudent() {
//         try {
//            let res=await axios.get('http://localhost:3000/students')
//             console.log(res)
//             setStudents(res.data);
//         }
//         catch (errors) {
//             console.log(errors);
//         }
//     }
function onDelete(id){
    if(confirm('Do you want to Delete'+id)){
        axios.delete('http://localhost:3000/students/'+id);
       getAllStudent();
    }
}
function onUpdate(id){
    if(confirm("Do you want to update Student Details"+id));
    navigate('/updateForm/'+id);
    
}
    return (
        <>
            <div className="StudentDiv">
                <h1>Students Details</h1>
                {/* <button onClick={getAllStudent}>GET DATA</button><br/><br/> */}
                <table className="table table-bordered" style={{ margin: "auto", textAlign: "center", padding: "5px" }} border={1}>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>NAME</th>
                            <th>EMAIL</th>
                            <th>Contact</th>
                            <th>DOB</th>
                            <th>Courses</th>
                            <th>Batch</th>
                            <th>Area</th>
                            <th>City</th>
                            <th>Image</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            students.map((st, i) =>
                                <tr key={i}>
                                    <td>{i+1}</td>
                                    <td>{st.name}</td>
                                    <td>{st.email}</td>
                                    <td>{st.contact}</td>
                                    <td>{st.dob}</td>
                                    <td>{st.course.toString()}</td>
                                    <td>{st.batch}</td>
                                    <td>{st.address.area}</td>
                                    <td>{st.address.city}</td>
                                    <td><img src={st.imageUrl}></img></td>
                                    <td><button onClick={()=>onDelete(st.id)}>DELETE</button> <button onClick={()=>onUpdate(st.id)}>UPDATE</button></td>
                                </tr>
                            )
                        }
                    </tbody>

                </table>
            </div>
        </>
    )
}

export default Students