import { useState } from 'react'

export default function ContactForm({ 
    contact, userName, nameChange, userEmail, emailChange, userPhone, phoneChange
}) {

    return (
            <form className="form-card" action="">
                <h2>Personal Details:</h2>
                <div className='form-inputs'>
                    <label for="name">Name (required):</label>
                    <input userName={userName} onChange={nameChange} class='input-field' type="text" id="name" name="full-name" required />
                </div>

                <div className='form-inputs'>
                    <label for='email'>Email:</label>
                    <input userEmail={userEmail} onChange={emailChange} class='input-field' type="email" id='email' name='user-email' />
                </div>

                <div className='form-inputs'>
                    <label for='phone'>Phone:</label>
                    <input userPhone={userPhone} onChange={phoneChange} class='input-field' type="tel" id='phone' name='user-phone' />
                </div>
            </form>
    );
}