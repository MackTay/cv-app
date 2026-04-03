import { useState } from 'react'

export default function EdForm() {

    return (
            <form className="form-card" action="">
                <h2>Education:</h2>
                <div className='form-inputs'>
                    <label for="school-name">School Name:</label>
                    <input class='input-field' type="text" id="school-name" name="user-school-name" />
                </div>

                <div className='form-inputs'>
                    <label for='degree'>Degree Name:</label>
                    <input class='input-field' type="text" id='degree' name='user-degree' />
                </div>

                <div className='form-inputs'>
                    <label for='grad'>Graduation Date:</label>
                    <input class='input-field' type="date" id='grad' name='grad-date' />
                </div>
                <button className='add-btn'>Add Another!</button>
            </form>
    );
}