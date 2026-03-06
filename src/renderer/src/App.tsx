import { useState } from 'react'
import { MainLayout } from './layouts/MainLayout'
import { ComponentPage } from './pages/ComponentPage'

function App() {
  const [activeTab, setActiveTab] = useState('Component')

  return (
    <MainLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'Component' && <ComponentPage />}
      {activeTab === 'Api Code' && <div className="text-center text-zinc-500">API Sayfası Yakında...</div>}
      {activeTab === 'Controller' && <div className="text-center text-zinc-500">Controller Sayfası Yakında...</div>}
    </MainLayout>
  )
}

export default App