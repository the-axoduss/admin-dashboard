
import React, { useState } from 'react'
import Sidebar from './components/Layouts/Sidebar'
import Dashboard from './components/Dashboard/Dashboard';
import { useAtom } from 'jotai';
import Header from './components/Layouts/Header';
import {darkModeAtom} from './components/Layouts/Header'

const App = () => {

  const [sideBarCollapsed , setSideBarCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");
const [darkMode] =useAtom(darkModeAtom);
   
  return (
  <div className={darkMode ? "dark" : ""}>
    <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800
    dark:to-slate-900 transition-all duration-500`}>
      <div className='flex h-screen overflow-hidden'>

<Sidebar
collapsed={sideBarCollapsed} 
onToggle={()=> sideBarCollapsed(!setSideBarCollapsed)} 
currentPage={currentPage}
onPageChange={setCurrentPage}

/>
<div className='flex-1 flex flex-col overflow-hidden'>
  <Header 
  sideBarCollapsed={sideBarCollapsed}
  onToggleSidebar = {()=> setSideBarCollapsed(!sideBarCollapsed)}
  
  />
 <main className={`flex-1 overflow-y-auto bg-transparent`}>
  <div className='p-6 space-y-6'>
    
 {currentPage === "dashboard" && <Dashboard />}
  </div>
 </main>
</div>
      </div>
    </div>
    </div>
  )
}

export default App
