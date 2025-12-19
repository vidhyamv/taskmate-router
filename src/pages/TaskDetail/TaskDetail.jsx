import React from 'react'
import './TaskDetail.css'
import { useParams } from 'react-router-dom'

function TaskDetail() {

  const {id} = useParams();
  
  return (
    <main>
      <h1 className='page-title'>{id}</h1>
      <p className='description'>
        Each marketing team can choose the best type of SaaS presentation based on the 
        requirements of their target audience. As the SaaS market provides users with high-quality applications, the definition of a tech demo will be used here.  
      </p>
    </main>        
  )
}

export default TaskDetail
