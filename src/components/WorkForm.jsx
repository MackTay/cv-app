import { useState } from 'react'

export default function WorkForm() {

    return (
            <form className="work-form-card" action="">
                <h2>Work History:</h2>
                <div className='form-inputs'>
                    <label for="company">Company Name:</label>
                    <input class='input-field' type="text" id="company" name="company-name" />
                </div>

                <div className='form-inputs'>
                    <label for="position">Position:</label>
                    <input class='input-field' type="text" id="position" name="user-position" />
                </div>

                <div className='form-inputs'>
                    <label for='start'>Start Date:</label>
                    <input class='input-field' type="date" id='start' name='start-date' />
                </div>

                <div className='form-inputs'>
                    <label for='end'>End Date:</label>
                    <input class='input-field' type="date" id='end' name='end-date' />
                </div>

                <div className='responsibilities'>
                    <label for='responsibilities'>Responsibilities:</label>
                    <textarea id='phone' name='responsibilities' rows='4' cols='50' />
                </div>
                <button className='add-btn'>Add Another!</button>
            </form>
    );
}