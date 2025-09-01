
import React, { useState } from 'react'
import Sidebar from './components/Layouts/Sidebar'
import Header from './components/Layouts/Header'
import Dashboard from './components/Dashboard/Dashboard';

const App = () => {

  const [sideBarCollapsed , setSideBarCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");

  const [theme , setTheme]= useState("bg-white");
    
     const changeTheme =() =>{
      if(theme === "bg-white"){
        setTheme("bg-black");
      }else{
        setTheme("bg-white");
      }
     }
   
   
  return (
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
  changeTheme={changeTheme}
  />
 <main className={`flex-1 overflow-y-auto ${theme}`}>
  <div className='p-6 space-y-6'>
    
 {currentPage === "dashboard" && <Dashboard />}
  </div>
 </main>
</div>
      </div>
    </div>
  )
}

export default App
