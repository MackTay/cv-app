import { useState } from 'react'

export default function EdForm( { ed, currSchool, schoolNameChange, currDegree, degreeChange, currGradDate, gradDateChange, addEd } ) { // need to add all the necessary arguments here and to the same component inside Preview

    return (
            <form className="form-card" action="">
                <h2>Education:</h2>
                <div className='form-inputs'>
                    <label for="school-name">School Name:</label>
                    <input value={currSchool} onChange={schoolNameChange} class='input-field' type="text" id="school-name" name="user-school-name" />
                </div>

                <div className='form-inputs'>
                    <label for='degree'>Degree Name:</label>
                    <input value={currDegree} onChange={degreeChange} class='input-field' type="text" id='degree' name='user-degree' />
                </div>

                <div className='form-inputs'>
                    <label for='grad'>Graduation Date:</label>
                    <input currGradDate={currGradDate} onChange={gradDateChange} class='input-field' type="date" id='grad' name='grad-date' />
                </div>
                <button onClick={addEd} className='add-btn'>Add Another!</button>
            </form>
    );
}