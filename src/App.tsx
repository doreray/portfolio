import Header from './components/Header'
import Intro from './components/Intro'
import About from './components/About'
import Stack from './components/Stack'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import RocketCursor from './components/RocketCursor'
import './App.css'

function App() {
  return (
    <>
      <RocketCursor />
      <Header />
      <main>
        <Intro />
        <About />
        <Stack />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  )
}

export default App
