import { useState } from 'react'

export default function WorkForm({ currWorkPlace, workPlaceChange, currPosition, positionChange, currWorkStart, workStartChange, currWorkEnd, workEndChange, currDuties, dutiesChange, addWork }) {

    return (
            <form className="work-form-card" action="">
                <h2>Work History:</h2>
                <div className='form-inputs'>
                    <label for="company">Company Name:</label>
                    <input value={currWorkPlace} onChange={workPlaceChange} class='input-field' type="text" id="company" name="company-name" />
                </div>

                <div className='form-inputs'>
                    <label for="position">Position:</label>
                    <input value={currPosition} onChange={positionChange} class='input-field' type="text" id="position" name="user-position" />
                </div>

                <div className='form-inputs'>
                    <label for='start'>Start Date:</label>
                    <input value={currWorkStart} onChange={workStartChange} class='input-field' type="date" id='start' name='start-date' />
                </div>

                <div className='form-inputs'>
                    <label for='end'>End Date:</label>
                    <input value={currWorkEnd} onChange={workEndChange} class='input-field' type="date" id='end' name='end-date' />
                </div>

                <div className='responsibilities'>
                    <label for='responsibilities'>Responsibilities:</label>
                    <textarea value={currDuties} onChange={dutiesChange} id='phone' name='responsibilities' rows='4' cols='50' />
                </div>
                <button onClick={addWork} className='add-btn'>Confirm it!</button>
            </form>
    );
}