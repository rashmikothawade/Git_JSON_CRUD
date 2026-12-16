import axios from "axios";
import { useEffect, useState } from "react"

function User() {
    let [users, setUsers] = useState([]);
    useEffect(() => {
        getUsers();
    }, []);
    async function getUsers() {
        try {
            let res = await axios.get('https://dummyjson.com/users')
            setUsers(res.data.users)
        }
        catch (errors) {
            console.log(errors);

        }
    }
    return (
        <>
            <h1>User Details</h1>
            <table border={1} className="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Gender</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Birth Date</th>
                        <th>City</th>
                        <th>State</th>
                        <th>Country</th>
                        <th>Company Name</th>
                        <th>Role</th>
                        <th>Image</th>

                    </tr>
                </thead>
                <tbody>
                    {
                        users.map((ur, i) =>
                            <tr key={i}>
                                <td>{ur.id}</td>
                                <td>{ur.firstName}</td>
                                <td>{ur.lastName}</td>
                                <td>{ur.gender}</td>
                                <td>{ur.email}</td>
                                <td>{ur.phone}</td>
                                <td>{ur.birthDate}</td>
                                <td>{ur.address.city}</td>
                                <td>{ur.address.state}</td>
                                <td>{ur.address.country}</td>
                                <td>{ur.company.name}</td>
                                <td>{ur.role}</td>
                                <td><img src={ur.image}></img></td>
                            </tr>
                        )
                    }
                </tbody>

            </table>
        </>
    )
}

export default User