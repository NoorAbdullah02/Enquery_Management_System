import axios from 'axios'
import { useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import Swal from 'sweetalert2/dist/sweetalert2.js'


const right = () => {

    const [users, SetUsers] = useState([]);


    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await axios.get('http://localhost:3000/api/view');
                SetUsers(res.data.lists);
                fetchUsers();

            } catch (err) {
                console.log("Error in fetching users", err);
            }
        };
        fetchUsers();
    }, [])

    async function onEdit(user) {
        const { value: formValues } = await Swal.fire({
            title: "Edit User",
            html: `
        <input id="swal-name" class="swal2-input" placeholder="Name" value="${user.name}">
        <input id="swal-email" class="swal2-input" placeholder="Email" value="${user.email}">
        <input id="swal-phone" class="swal2-input" placeholder="Phone" value="${user.phone}">
        <textarea id="swal-text" class="swal2-textarea" placeholder="Description">${user.text}</textarea>
      `,
            focusConfirm: false,
            showCancelButton: true,
            preConfirm: () => {
                return {
                    name: document.getElementById("swal-name").value,
                    email: document.getElementById("swal-email").value,
                    phone: document.getElementById("swal-phone").value,
                    text: document.getElementById("swal-text").value,
                };
            },
        });

        if (formValues) {
            try {
                await axios.put(`http://localhost:3000/api/admin/edit/${user.id}`, formValues);
                SetUsers(users.map((u) => (u.id === user.id ? { ...u, ...formValues } : u)));
                toast.success("User updated successfully");
            } catch (err) {
                console.error("Error updating user", err);
                toast.error("Failed to update user");
            }
        }
    }


    async function onDelete(id) {
        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
                confirmButton: "btn btn-success",
                cancelButton: "btn btn-danger"
            },
            buttonsStyling: false
        });

        swalWithBootstrapButtons.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "No, cancel!",
            reverseButtons: true
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await axios.delete(`http://localhost:3000/api/admin/delete/${id}`);
                    SetUsers(users.filter((user) => user.id !== id));
                    toast.success("User deleted successfully");
                } catch (err) {
                    console.log("Error in deleting user", err);
                    toast.error("Failed to delete user");
                }

                swalWithBootstrapButtons.fire({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    icon: "success"
                });
            } else if (result.dismiss === Swal.DismissReason.cancel) {
                swalWithBootstrapButtons.fire({
                    title: "Cancelled",
                    text: "Your imaginary file is safe :)",
                    icon: "error"
                });
            }
        });
    }

    
    return (
        <div className="overflow-x-auto">
            <ToastContainer />

            <table className="table">
                {/* head */}
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Description</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {/* row 1 */}
                    {users.map((user) => (
                        <tr key={user.id}>
                            <th>{user.id}</th>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                            <td>{user.text}</td>
                            <td>
                                <button onClick={() => {
                                    onEdit(user);
                                }} className="btn btn-outline btn-warning">Edit</button>
                            </td>
                            <td><button onClick={() => {
                                onDelete(user.id);
                            }} className="btn btn-outline btn-error">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default right