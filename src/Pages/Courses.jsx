import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Courses() {
    let [courses, setCourses] = useState([]);
    useEffect(() => {
        axios.get('http://localhost:3000/courses')
            .then((res) => setCourses(res.data))
            .catch((errors) => console.log(errors))
    }, []);
    return (
        <>
            <h1>Courses Details</h1>
            <table className="table table-bordered" style={{ margin: "auto", textAlign: "center", padding: "5px" }} border={1}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>NAME</th>
                        <th>FEES</th>
                        <th>DURATION</th>
                        <th>ACTION</th>

                    </tr>
                </thead>
                <tbody>
                    {
                        courses.map((cr, i) =>
                            <tr key={i}>
                                <td>{i+1}</td>
                                <td>{cr.cname}</td>
                                <td>{cr.fees}</td>
                                <td>{cr.duration}</td>
                                <td><button>Delete  </button>  <button>Update</button></td>
                            </tr>
                        )
                    }
                </tbody>

            </table>
        </>
    )
}

export default Courses