import { Compass, Home } from 'lucide-react'
import Layout from './components/Layout'
import { parseRoute, useHashRoute } from './lib/router'
import HomePage from './pages/Home'
import Courses from './pages/Courses'
import Track from './pages/Track'
import Module from './pages/Module'
import Lesson from './pages/Lesson'
import Exercise from './pages/Exercise'
import Quiz from './pages/Quiz'
import Projects from './pages/Projects'
import Project from './pages/Project'
import Playground from './pages/Playground'
import Progress from './pages/Progress'
import Certificate from './pages/Certificate'

function NotFound({ path }) {
  return (
    <div className="empty-page">
      <span className="empty-page-icon"><Compass size={30} /></span>
      <h1>Cette page n’existe pas</h1>
      <p>La route <code>{path}</code> est introuvable. Elle a peut-être été déplacée.</p>
      <div className="empty-page-actions">
        <a className="btn btn-primary" href="#/"><Home size={16} /> Retour à l’accueil</a>
        <a className="btn btn-ghost" href="#/cours">Explorer les cours</a>
      </div>
    </div>
  )
}

export default function App() {
  const path = useHashRoute()
  const { segments } = parseRoute(path)
  const [section, id] = segments

  let page
  switch (section) {
    case undefined:
      page = <HomePage />
      break
    case 'cours':
      page = id ? <Track key={id} trackId={id} /> : <Courses />
      break
    case 'module':
      page = id ? <Module key={id} moduleId={id} /> : <NotFound path={path} />
      break
    case 'lecon':
      page = id ? <Lesson key={id} lessonId={id} /> : <NotFound path={path} />
      break
    case 'exercice':
      page = id ? <Exercise key={id} exerciseId={id} /> : <NotFound path={path} />
      break
    case 'quiz':
      page = id ? <Quiz key={id} moduleId={id} /> : <NotFound path={path} />
      break
    case 'projets':
      page = <Projects />
      break
    case 'projet':
      page = id ? <Project key={id} projectId={id} /> : <NotFound path={path} />
      break
    case 'playground':
      page = <Playground />
      break
    case 'progression':
      page = <Progress />
      break
    case 'certificat':
      page = <Certificate />
      break
    default:
      page = <NotFound path={path} />
  }

  return <Layout path={path}>{page}</Layout>
}
