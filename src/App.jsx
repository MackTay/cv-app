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

// Everything required for work section state

const [work, setWork] = useState(
    [
      {
        id: 0,
        workPlace: '',
        position: '',
        workStart: '',
        workEnd: '',
        duties: ''
      }
    ]
    );

    // addWork adds a work object with empty values onto the state
    // Also prevents default for button 

  const addWork = (e) => {
    e.preventDefault();
    setWork(
    prev => [ ...prev, {id: prev[prev.length - 1].id + 1, workPlace: '', position: '', workStart: '', workEnd: '', duties: ''} ]
  )};

  // removeWork will remove an entire work object from the array and from display when called onClick

  const removeWork = (compId) => {
    setWork(prev => prev.filter(item => item.id !== compId));
  };

  const handleWorkPlace = (e) => {
    setWork(prev => prev.map(item =>
      item.id === prev[prev.length - 1].id ? { ...item, workPlace: e.target.value } : item
    ));
  };
  const handlePosition = (e) => {
    setWork(prev => prev.map(item =>
      item.id === prev[prev.length - 1].id ? { ...item, position: e.target.value } : item
    ));
  };
  const handleWorkStart = (e) => {
    setWork(prev => prev.map(item =>
      item.id === prev[prev.length - 1].id ? { ...item, workStart: e.target.value } : item
    ))
  };
  const handleWorkEnd = (e) => {
    setWork(prev => prev.map(item =>
      item.id === prev[prev.length - 1].id ? { ...item, workEnd: e.target.value } : item
    ))
  };
  const handleDuties = (e) => {
    setWork(prev => prev.map(item =>
      item.id === prev[prev.length - 1].id ? { ...item, duties: e.target.value } : item
    ));
  };

  const currWorkPlace = work[work.length - 1].workPlace;
  const currPosition = work[work.length - 1].position;
  const currWorkStart = work[work.length - 1].workStart;
  const currWorkEnd = work[work.length - 1].workEnd;
  const currDuties = work[work.length - 1].duties;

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
        currSchool={currSchool}
        schoolNameChange={handleSchoolName}
        currDegree={currDegree}
        degreeChange={handleDegree}
        currGradDate={currGradDate}
        gradDateChange={handleGradDate}
        addEd={addEd}
        />
        <WorkForm
        currWorkPlace={currWorkPlace}
        workPlaceChange={handleWorkPlace}
        currPosition={currPosition}
        positionChange={handlePosition}
        currWorkStart={currWorkStart}
        workStartChange={handleWorkStart}
        currWorkEnd={currWorkEnd}
        workEndChange={handleWorkEnd}
        currDuties={currDuties}
        dutiesChange={handleDuties}
        addWork={addWork}
        />
      </div>
      <Preview
      name={contact.name}
      email={contact.email}
      phone={contact.phone}
      schools={ed}
      removeEd={removeEd}
      workPlaces={work}
      removeWork={removeWork}
      />
    </>
    
  )
}

export default App
