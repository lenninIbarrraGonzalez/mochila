import React from 'react'
import PropTypes from 'prop-types'
import Head from 'next/head'
import Header from './Header'

const Layout = ({ user, children }) => (
  <>
    <Head>
      <title>Mochila Proyectos</title>
    </Head>
    <Header user={user} />
    <main>
      <div className='container'>{children}</div>
    </main>
  </>
)

Layout.propTypes = {
  children: PropTypes.node,
  user: PropTypes.object
}

export default Layout
