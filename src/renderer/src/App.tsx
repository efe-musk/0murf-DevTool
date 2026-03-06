import React, { useState } from 'react'
import { MainLayout } from './layouts/MainLayout'
import { PAGES, PageId } from './pages/config'

export default function App() {
  const [activeTab, setActiveTab] = useState<PageId>('Component')

  // Obje içinden bileşeni dinamik olarak çek
  const ActiveComponent = PAGES[activeTab];

  return (
    <MainLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      <ActiveComponent />
    </MainLayout>
  )
}