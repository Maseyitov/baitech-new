import SidebarApp from '@/components/profile/sidebar/ProfileSidebar'
import React, { Suspense } from 'react'

function page() {
  return (
    <>
      <Suspense fallback={null}>
        <SidebarApp />
      </Suspense>
    </>
  )
}

export default page
