import { Button, Label, TextInput, Textarea } from "flowbite-react";
import { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';



const left = () => {

    const [name, Setname] = useState('');
    const [email, Setemail] = useState('');
    const [phone, Setphone] = useState('');
    const [text, Setext] = useState('');
    const [success, Setsuccess] = useState(false);

    function SubmitHandler(e) {


        // alert("Form Submitted Successfully")
        e.preventDefault();


        try {
            axios.post('http://localhost:3000/api/insert', {
                name, email, phone, text
            })

            Setname('');
            Setemail('');
            Setphone('');
            Setext('');
            Setsuccess(true);
            toast.success("Form Submitted Successfully");

            setTimeout(() => {
                Setsuccess(false);
            }, 3000);
            

        } catch (err) {
            console.log("Error in submitting form", err);
        }
    }

    return (

        <div className='bg-gray-900 p-4 py-4 m-4 rounded-lg shadow-lg '>
            <h2 className='text-[20px] font-bold text-3xl flex justify-center ' >Entry Form</h2>

            <form onSubmit={(e) => {
                SubmitHandler(e);
            }} className="flex max-w-md flex-col gap-4">
                <div>
                    <div className="mb-2 block">
                        <Label htmlFor="name">Your Name</Label>
                    </div>
                    <TextInput id="name"
                        type="name"
                        placeholder="Enter your Name"
                        required
                        value={name}
                        onChange={(e) => {
                            Setname(e.target.value)
                        }}
                    />
                </div>
                <div>
                    <div className="mb-2 block">
                        <Label htmlFor="email1">Your email</Label>
                    </div>
                    <TextInput id="email1"
                        type="email"
                        placeholder="noor@gmail.com"
                        required
                        value={email}
                        onChange={(e) => {
                            Setemail(e.target.value);
                        }}
                    />
                </div>
                <div>
                    <div className="mb-2 block">
                        <Label htmlFor="mobile">Your mobile</Label>
                    </div>
                    <TextInput id="mobile" type="number"
                        required
                        value={phone}
                        onChange={(e) => {
                            Setphone(e.target.value);
                        }}
                    />
                </div>
                <div className="max-w-md">
                    <div className="mb-2 block">
                        <Label htmlFor="comment">Your message</Label>
                    </div>
                    <Textarea id="comment"
                        placeholder="Leave a comment..."
                        required rows={4}
                        value={text}
                        onChange={(e) => {
                            Setext(e.target.value);
                        }}
                    />
                </div>

                <Button type="submit">Submit</Button>
                <ToastContainer />
                {success && (
                    <div role="alert" className="alert alert-info">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="h-6 w-6 shrink-0 stroke-current">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                        <span>Submitted Successfully!</span>
                    </div>
                )}
            </form>
        </div>

    )
}

export default left