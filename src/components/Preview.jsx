import { useState } from 'react'

export default function Preview({ name, email, phone, school, degree, grad, workName, position, workStart, workEnd, responsibilities }) {
    return (
        <div class="preview">
        <h2>{name}</h2>
        <p class='contact-preview'>Email: {email} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Phone: {phone}</p>
        <h3>Education</h3>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Similique, rerum, vitae alias illum, a numquam dolor incidunt consequatur esse facilis ex explicabo. Facere delectus eos minus rerum, ut praesentium at!</p>
        </div>
    );
}