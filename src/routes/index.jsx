import { Route } from 'react-router-dom'
import { UserPage } from '../pages/UserPage.jsx'
import { DriverPage } from '../pages/DriverPage.jsx'
import { AdminPage } from '../pages/AdminPage.jsx'
import { AdminLoginPage } from '../pages/AdminLoginPage.jsx'

import { Fragment } from 'react'

export const routes = (
  <Fragment>
    <Route path="/" element={<UserPage />} />
    <Route path="/user" element={<UserPage />} />
    <Route path="/driver" element={<DriverPage />} />
    <Route path="/admin" element={<AdminPage />} />
    <Route path="/admin/login" element={<AdminLoginPage />} />
  </Fragment>
)