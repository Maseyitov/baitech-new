import SidebarApp from '@/components/profile/sidebar/ProfileSidebar'
import React, { Suspense } from 'react'

function page() {
  return (
    <>
      {/* Высота на время проверки входа — чтобы футер не прыгал */}
      <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
        <SidebarApp />
      </Suspense>
    </>
  )
}

export default page
