import { useEffect, useState } from 'react'
import { profile as p } from './profile.js'

export const projectHash = (project) => `#project/${project.slug}`

export function useDetails() {
  const [entry, setEntry] = useState(null)
  useEffect(() => {
    function readLink() {
      const index = p.projects.findIndex((project) => projectHash(project) === location.hash)
      if (index < 0) {
        setEntry(null)
        return
      }
      if (!history.state?.fromPortfolio) {
        document.getElementById('Projects').scrollIntoView({ behavior: 'instant' })
      }
      setEntry({ group: 'projects', index })
    }
    readLink()
    window.addEventListener('hashchange', readLink)
    return () => window.removeEventListener('hashchange', readLink)
  }, [])
  function open(group, index) {
    if (group === 'projects') {
      history.pushState({ fromPortfolio: true }, '', projectHash(p.projects[index]))
    }
    setEntry({ group, index })
  }
  function select(index) {
    if (entry.group === 'projects')
      history.replaceState(history.state, '', projectHash(p.projects[index]))
    setEntry({ ...entry, index })
  }
  function close() {
    setEntry(null)
    if (entry.group === 'projects') {
      if (history.state?.fromPortfolio) history.back()
      else history.replaceState(null, '', '#Projects')
    }
  }
  return { entry, open, select, close }
}
