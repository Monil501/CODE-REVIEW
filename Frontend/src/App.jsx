import { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import Editor from "react-simple-code-editor"
import prism from "prismjs"
import Markdown from "react-markdown"
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import axios from 'axios'
import './App.css'

function App() {
  const [ count, setCount ] = useState(0)
  const [ code, setCode ] = useState(`function sum() {
  return 1 + 1
}`)

  const [ review, setReview ] = useState(``)
  const [ loading, setLoading ] = useState(false)
  const [ error, setError ] = useState('')

  useEffect(() => {
    prism.highlightAll()
  }, [])

  // Re-highlight code blocks when review changes
  useEffect(() => {
    if (review) {
      setTimeout(() => {
        prism.highlightAll()
      }, 100)
    }
  }, [review])

  async function reviewCode() {
    if (!code.trim()) {
      setError('Please enter some code to review')
      return
    }

    setLoading(true)
    setError('')
    setReview('')

    try {
      const response = await axios.post('http://localhost:3000/ai/get-review', { code })
      console.log('API Response:', response.data) // Debug log
      setReview(response.data)
    } catch (err) {
      console.error('Error getting review:', err)
      if (err.response) {
        setError(`Server error: ${err.response.data}`)
      } else if (err.request) {
        setError('Network error: Could not connect to server')
      } else {
        setError('Error: Something went wrong')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <main>
        <div className="left">
          <div className="code">
            <Editor
              value={code}
              onValueChange={code => setCode(code)}
              highlight={code => prism.highlight(code, prism.languages.javascript, "javascript")}
              padding={10}
              style={{
                fontFamily: '"Fira code", "Fira Mono", monospace',
                fontSize: 16,
                border: "1px solid #ddd",
                borderRadius: "5px",
                height: "100%",
                width: "100%"
              }}
            />
          </div>
          <div
            onClick={reviewCode}
            className={`review ${loading ? 'loading' : ''}`}
            style={{ opacity: loading ? 0.7 : 1, pointerEvents: loading ? 'none' : 'auto' }}
          >
            {loading ? 'Reviewing...' : 'Review'}
          </div>
        </div>
        <div className="right">
          {error && (
            <div style={{ color: '#ff6b6b', marginBottom: '1rem', padding: '1rem', backgroundColor: '#2d2d2d', borderRadius: '0.5rem' }}>
              <strong>Error:</strong> {error}
            </div>
          )}
          {loading && (
            <div style={{ color: '#4ecdc4', marginBottom: '1rem', padding: '1rem', backgroundColor: '#2d2d2d', borderRadius: '0.5rem' }}>
              <strong>Generating review...</strong> Please wait while AI analyzes your code.
            </div>
          )}
          {review && (
            <div style={{ whiteSpace: 'pre-wrap', wordWrap: 'break-word' }}>
              <Markdown
                rehypePlugins={[ rehypeHighlight ]}
                components={{
                  code({node, inline, className, children, ...props}) {
                    const match = /language-(\w+)/.exec(className || '')
                    return !inline && match ? (
                      <pre className={className}>
                        <code className={className} {...props}>
                          {children}
                        </code>
                      </pre>
                    ) : (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    )
                  }
                }}
              >
                {review}
              </Markdown>
            </div>
          )}
        </div>
      </main>
    </>
  )
}

export default App