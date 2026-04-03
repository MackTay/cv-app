import { useState } from 'react'
import './App.css'
import Preview from './components/Preview.jsx'
import ContactForm from './components/ContactForm.jsx'
import EdForm from './components/EdForm.jsx'
import WorkForm from './components/WorkForm.jsx'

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
  const handleSchool = (e) => setEd( {...ed, school: e.target.value });
  const handleDegree = (e) => setEd( {...ed, email: e.target.value });
  const handleGradDate = (e) => setEd( {...ed, phone: e.target.value });
    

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
        <EdForm />
        <WorkForm />
      </div>
      <Preview
      name={contact.name}
      email={contact.email}
      phone={contact.phone}
      />
    </>
    
  )
}

export default App
