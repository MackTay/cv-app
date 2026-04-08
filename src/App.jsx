import { useState } from 'react'
import './App.css'
import Preview from './components/Preview.jsx'
import ContactForm from './components/ContactForm.jsx'
import EdForm from './components/EdForm.jsx'
import WorkForm from './components/WorkForm.jsx'
import { parse, format, isValid } from "date-fns";

function App() {
  const [contact, setContact] = useState({
        name: '',
        email: '',
        phone: ''
    });
  const handleName = (e) => setContact( {...contact, name: e.target.value });
  const handleEmail = (e) => setContact( {...contact, email: e.target.value });
  const handlePhone = (e) => setContact( {...contact, phone: e.target.value });

  const [ed, setEd] = useState(
    [
      {
        id: 0,
        schoolName: '',
        degree: '',
        gradDate: ''
      }
    ]
    );

    // addEd adds a school object with empty values onto the state
    // Also prevents default for button 

  const addEd = (e) => {
    e.preventDefault();
    setEd(
    prev => [ ...prev, {id: prev[prev.length - 1].id + 1, schoolName: '', degree: '', gradDate: ''} ]
  )};

  // removeEd will remove an entire ed object from the array and from display when called onClick

  const removeEd = (compId) => {
    setEd(prev => prev.filter(item => item.id !== compId));
  };

  const handleSchoolName = (e) => {
    setEd(prev => prev.map(item =>
      item.id === prev[prev.length - 1].id ? { ...item, schoolName: e.target.value } : item
    ));
  };
  const handleDegree = (e) => {
    setEd(prev => prev.map(item =>
      item.id === prev[prev.length - 1].id ? { ...item, degree: e.target.value } : item
    ));
  };
  const handleGradDate = (e) => {
    setEd(prev => prev.map(item =>
      item.id === prev[prev.length - 1].id ? { ...item, gradDate: e.target.value } : item
    ))
  };

  const currSchool = ed[ed.length - 1].schoolName;
  const currDegree = ed[ed.length - 1].degree;
  const currGradDate = ed[ed.length - 1].gradDate;
  let gradDateFormatted = '';
  if (currGradDate) {
  const date = parse(currGradDate, "yyyy-MM-dd", new Date());
  
  if (isValid(date)) {
    gradDateFormatted = format(date, "MMMM do, yyyy");
  }
}


  return (
    <>
      <h1>CV Express</h1>
      <div className="form-bar">
        <ContactForm
        contact={contact}
        userName={contact.name}
        nameChange={handleName}
        userEmail={contact.email}
        emailChange={handleEmail}
        userPhone={contact.phone}
        phoneChange={handlePhone}
        />
        <EdForm
        ed={ed}
        currSchool={currSchool}
        schoolNameChange={handleSchoolName}
        currDegree={currDegree}
        degreeChange={handleDegree}
        currGradDate={gradDateFormatted}
        gradDateChange={handleGradDate}
        addEd={addEd}
        />
        <WorkForm />
      </div>
      <Preview
      name={contact.name}
      email={contact.email}
      phone={contact.phone}
      schools={ed}
      removeEd={removeEd}
      />
    </>
    
  )
}

export default App
