import React from 'react';
import './App.css';
import About from './About';

function App() {
  return (
    <div className="App">
      <h1>Моє резюме</h1>
      <p><strong>Ім’я:</strong> Іван Петренко</p>
      <p><strong>Посада:</strong> Junior Frontend Developer</p>
      <p><strong>Освіта:</strong> ДТЕУ, Факультет інформаційних технологій</p>
      <p><strong>Навички:</strong> HTML, CSS, JavaScript, React</p>

      <About />
    </div>
  );
}

export default App;
