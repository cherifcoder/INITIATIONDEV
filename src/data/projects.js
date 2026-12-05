import htmlProjects from './projects-html'
import cssProjects from './projects-css'
import jsProjects from './projects-js'
import jsApps from './projects-js-apps'
import frameworkProjects from './projects-frameworks'

const projects = [
  ...htmlProjects,
  ...cssProjects,
  ...jsProjects,
  ...jsApps,
  ...frameworkProjects,
]

export const projectsByTrack = projects.reduce((acc, project) => {
  acc[project.trackId] = acc[project.trackId] || []
  acc[project.trackId].push(project)
  return acc
}, {})

export default projects
