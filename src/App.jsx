import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PersonalInformation from "./PersonalInformation";
import EducationalBackground from "./EducationalBackground";

function App() {
  return (
    <div>
      <PersonalInformation
        firstName="Gian"
        middleName="Bella"
        lastName="Bandales"
        address="Mamburao Occidental Mindoro"
        birthdate="September 7, 2004"
      />

      <EducationalBackground
        elementary="Mamburao Central School"
        elementaryYear="2010-2016"
        juniorHigh="OMNHS"
        juniorHighYear="2016-2021"
        seniorHigh="OMNHS"
        seniorHighYear="2021 - 2023"
        college="Occidental Mindoro State College"
        collegeYear="2023 - 2026"
      />
    </div>
  );
}

export default App;
