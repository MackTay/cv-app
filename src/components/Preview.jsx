import { useState } from 'react'
import { parse, format, isValid } from "date-fns";

export default function Preview({ name, email, phone, schools, removeEd, workName, position, workStart, workEnd, responsibilities }) {
    const edSection = () => {
      return (
        <>
          {schools.map((school) => {
            let gradDateFormatted = "";
            if (school.gradDate) {
              const date = parse(school.gradDate, "yyyy-MM-dd", new Date());
              if (isValid(date)) {
                gradDateFormatted = format(date, "MMMM do, yyyy");
              }
            }
            if (school.schoolName || school.degree) return (
              <div className='school' key={school.id}>
                <div>
                  <h4>{school.schoolName}</h4>
                  <p>{school.degree}, graduated {gradDateFormatted}</p>
                </div>
                <button onClick={() => removeEd(school.id)} className='remove-ed'>Remove Section</button>
              </div>
            );
          })}
        </>
      );
    };

    return (
        <div class="preview">
        <h2>{name}</h2>
        <p class='contact-preview'>Email: {email} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Phone: {phone}</p>
        <h3>Education</h3>
          {edSection()}
        <h3>Work History</h3>
          
        </div>
    );
}