import { useEffect, useState } from "react";

function Page() {

    const [employees, setEmployees] = useState([]);

    useEffect(() => {

        fetch("http://localhost:5000/employees")
            .then(response => response.json())
            .then(data => setEmployees(data))
            .catch(error => console.log(error));

    }, []);

    return (
        <div className="container">

            <h1>Employee Manager</h1>

            <h2>Employee List</h2>

            <table border="1">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Salary</th>
                    </tr>
                </thead>

                <tbody>

                    {employees.map(emp => (

                        <tr key={emp.id}>
                            <td>{emp.id}</td>
                            <td>{emp.name}</td>
                            <td>{emp.email}</td>
                            <td>{emp.department}</td>
                            <td>{emp.salary}</td>
                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default Page;
