import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { profile } from '../src/profile.js'
import { projectHash } from '../src/useDetails.js'

test('published case studies keep their share links when renamed or reordered', () => {
  const links = profile.projects.map(projectHash)
  assert.equal(new Set(links).size, links.length)
  for (const link of links) assert.match(link, /^#project\/[a-z0-9]+(?:-[a-z0-9]+)*$/)
  for (const slug of ['trucor', 'phase', 'ace-it', 'univibe'])
    assert.ok(links.includes(`#project/${slug}`))
})

test('each card has a title and readable detail sections with unique headings', () => {
  for (const entries of [profile.projects, profile.experience, profile.skills, profile.badges]) {
    assert.equal(new Set(entries.map((item) => item.title)).size, entries.length)
    for (const { title, details } of entries) {
      assert.ok(title.trim() && details.length)
      assert.equal(new Set(details.map(([heading]) => heading)).size, details.length, title)
      for (const [heading, body] of details) assert.ok(heading.trim() && body.trim(), title)
    }
  }
})

test('public profile, code and launch links use HTTPS', () => {
  const links = [profile.github, profile.linkedin, ...profile.repositories.map((repo) => repo.url)]
  for (const project of profile.projects) {
    if (project.githubUrl) links.push(project.githubUrl)
    if (project.liveUrl) links.push(project.liveUrl)
  }
  for (const link of links) assert.equal(new URL(link).protocol, 'https:', link)
})

test('project artwork and sharing metadata are available at the published location', () => {
  const { homepage } = JSON.parse(readFileSync('package.json', 'utf8'))
  const html = readFileSync('index.html', 'utf8')
  assert.ok(html.includes(`rel="canonical" href="${homepage}"`))
  assert.ok(html.includes(`property="og:image" content="${homepage}social-preview.png"`))
  for (const file of [
    'social-preview.png',
    'oshawott.png',
    ...profile.projects.map((p) => `${p.id}.png`),
  ]) {
    assert.ok(existsSync(`public/${file}`), file)
  }
})
