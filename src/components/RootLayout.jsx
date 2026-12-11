/* FOOD GENIE Root Layout
 * Wraps Navigation with Outlet for proper Router context
 */

import { Outlet } from 'react-router-dom'
import Navigation from './Navigation'

export default function RootLayout() {
  return (
    <>
      <Navigation />
      <Outlet />
    </>
  )
}