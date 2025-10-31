import { useState, useEffect } from 'react'
import './App.css'
import Comment, { type commentType } from './components/Comment.tsx'

let init = false

function App() {
  const [ comments, setComments ] = useState([])
  const [ formData, setFormData ] = useState({author: '', comment_text: ''})
  
  const getAllComments = async () => {
    const response = await fetch('http://127.0.0.1:8000/comments/')
    setComments(await response.json())
  } 
  
  useEffect(() => {
    if (!init) {
      init = true
      getAllComments()
    }
  }, [])
  
  async function handleSubmit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault()
    const response = await fetch('http://127.0.0.1:8000/comments/', {
      method: 'POST',
      body: JSON.stringify(formData)
    })
    if (response.ok) {
      setFormData({author: '', comment_text: ''})
      getAllComments()
    }
  }
  return (
    <>
      <header>
        <form>
          <h2>Add a comment...</h2>
          <div>
            <label htmlFor='author'>Name: </label>
            <input 
              type='text' 
              id='author' 
              name='author' 
              value={formData['author']}
              onChange={(e) => setFormData({...formData, author: e.target.value})}
              required
              autoComplete='off'
              />
          </div>
          <div>
            <label htmlFor='author'>Content: </label>
            <input 
              type='text' 
              id='comment_text' 
              name='comment_text' 
              value={formData['comment_text']}
              onChange={(e) => setFormData({...formData, comment_text: e.target.value})}
              required
              autoComplete='off'
             />
            <button onClick={handleSubmit}>Comment</button>
          </div>
        </form>
      </header>
      <main>
        <ul>
          {comments.map((c: commentType) => {return <li key={c['id']}><Comment {...c}/></li>})}
        </ul>
      </main>
    </>
  )
}

export default App
