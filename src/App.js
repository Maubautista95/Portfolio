import React, { useRef } from 'react';
import styled from 'styled-components';
import LanguageTopBar from './components/LanguageTopBar/LanguageTopBar';
import PageSpanish from './components/Pages/PageSpanish/PageSpanish';
import PageEnglish from './components/Pages/PageEnglish/PageEnglish';
import data from "./data/data.json"
import dataEnglish from "./data/dataEnglish.json"
import ArrowUp from "../src/components/ArrowUp/ArrowUp"
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

const initParticles = async (engine) => {
  await loadSlim(engine);
};

const DivBody = styled.div`
  font-family: "Quicksand", sans-serif;
`;



function App() {

  // Información extraída de data.json




  return (

    <ParticlesProvider init={initParticles}>
      <DivBody>
      <ArrowUp />
        <LanguageTopBar></LanguageTopBar>
        <BrowserRouter>
        <Routes>
          
          <Route path="/" element={<PageSpanish data={data} />} />
          <Route path="/en" element={<PageEnglish data={dataEnglish} />} />
          
        </Routes>
          
        </BrowserRouter>
        
      </DivBody>
    </ParticlesProvider>
  );
}

export default App;
