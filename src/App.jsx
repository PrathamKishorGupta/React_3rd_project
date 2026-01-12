import React from 'react'
import Card from './components/card'

const App = () => {

  const users = [ 
  {
    "name": "Aarav Sharma",
    "city": "Mumbai",
    "age": 28,
    "profession": "Software Engineer",
    "profile_photo": "https://example.com/images/aarav.jpg"
  },
  {
    "name": "Neha Patel",
    "city": "Ahmedabad",
    "age": 24,
    "profession": "Graphic Designer",
    "profile_photo": "https://example.com/images/neha.jpg"
  },
  {
    "name": "Rahul Verma",
    "city": "Delhi",
    "age": 32,
    "profession": "Marketing Manager",
    "profile_photo": "https://example.com/images/rahul.jpg"
  },
  {
    "name": "Sneha Iyer",
    "city": "Chennai",
    "age": 29,
    "profession": "Data Analyst",
    "profile_photo": "https://example.com/images/sneha.jpg"
  },
  {
    "name": "Vikram Singh",
    "city": "Jaipur",
    "age": 35,
    "profession": "Civil Engineer",
    "profile_photo": "https://example.com/images/vikram.jpg"
  }
]

return (
    <div>
       <div className='p-10'>
        { users.map(function(elem,idx){
          return <Card key = {idx} username={elem.name} age={elem.age} prof={elem.profession} city={elem.city} photu={elem.profile_photo} />
        })}
       </div>
    </div>
  )
}

export default App