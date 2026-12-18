import DOMPurify from 'dompurify'

// Open links in a new tab, safely
DOMPurify.addHook('afterSanitizeAttributes', (node) => {
  if (node.tagName === 'A' && node.getAttribute('href')) {
    node.setAttribute('target', '_blank')
    node.setAttribute('rel', 'noopener noreferrer')
  }
})

// The article HTML is cleaned before it is shown, so nothing harmful can slip in.
export default function PostContent({ html }) {
  const clean = DOMPurify.sanitize(html || '', { ADD_ATTR: ['target'] })
  return <div className="prose" dangerouslySetInnerHTML={{ __html: clean }} />
}
