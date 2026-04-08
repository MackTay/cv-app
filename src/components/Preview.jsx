import { useState } from 'react'
import { parse, format, isValid } from "date-fns";

export default function Preview({ name, email, phone, schools, removeEd, workPlaces, removeWork }) {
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
              <div className='sub-section' key={school.id}>
                <div>
                  <h4>{school.schoolName}</h4>
                  <p>{school.degree}, graduated {gradDateFormatted}</p>
                </div>
                <button onClick={() => removeEd(school.id)} className='remove-btn'>Remove Section</button>
              </div>
            );
          })}
        </>
      );
    };
    const workSection = () => {
      return (
        <>
          {workPlaces.map((place) => {
            let workStartFormatted = '';
            if (place.workStart) {
              const date = parse(place.workStart, "yyyy-MM-dd", new Date());
              if (isValid(date)) {
                workStartFormatted = format(date, "MMMM do, yyyy");
              }
            }
            let workEndFormatted = '';
            if (place.workEnd) {
              const date = parse(place.workEnd, "yyyy-MM-dd", new Date());
              if (isValid(date)) {
                workEndFormatted = format(date, "MMMM do, yyyy");
              }
            }
            if (place.workPlace || place.position || place.duties) return (
              <div className='sub-section' key={place.id}>
                <div>
                  <h4>{place.workPlace} - {workStartFormatted} to {workEndFormatted}</h4>
                  <h5>{place.position}</h5>
                  <p>{place.duties}</p>
                </div>
                <button onClick={() => removeWork(place.id)} className='remove-btn'>Remove Section</button>
              </div>
            );
          })}
        </>
      );
    };
    

    return (
        <div class="preview">
        <h2>Resume of {name}</h2>
        <p class='contact-preview'>Email: {email} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Phone: {phone}</p>
        <h3>Education</h3>
          {edSection()}
        <h3>Work History</h3>
          {workSection()}
        </div>
    );
}