import React from 'react'
import { useState, useEffect } from 'react'
import Navbar  from './Components/Navbar'
import ProfileForm from './Components/ProfileForm'
import ProfileList from './Components/ProfileList'
import ProfileView from './Components/ProfileView'
const App = () => {

const [page, setPage] = useState('create')
const [profiles, setProfiles] = useState(() => JSON.parse(localStorage.getItem('PROFILES')) || [])
const [selectedProfile, setSelectedProfile] = useState(null)

useEffect(() => {
  localStorage.setItem('PROFILES', JSON.stringify(profiles))
}, [profiles])

const addProfile = (profile) => {
  setProfiles([...profiles, {...profile, id: Date.now()}])
}

const deleteProfile = (id) => {
  const filteredProfile = profiles.filter(p => p.id != id)
  setProfiles(filteredProfile)
}

const showPage =(name) => {
  if(name == 'create' || name =='profiles')
  setPage(name)
}

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar page ={page} showPage ={showPage}/>
    <main className="max-w-5xl mx-auto px-6 py-8"> 
      {page == 'create' && <ProfileForm addProfile={addProfile}/>}
      {page == 'profiles' &&  !selectedProfile && <ProfileList    profiles={profiles} selectProfile={setSelectedProfile}/>}
      {page == 'profiles' &&  selectedProfile && <ProfileView  profile={selectedProfile} goBack ={()=> setSelectedProfile(null)} deleteProfile= {deleteProfile}/>}
      
    </main>
   </div>
  )
}

export default App