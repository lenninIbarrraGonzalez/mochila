import React from 'react'
import PropTypes from 'prop-types'
import Link from 'next/link'

const Header = ({ user }) => {
  return (
    <header>
      <nav>
        <ul>
          <li>
            <Link href='/'>
              <a>Inicio</a>
            </Link>
          </li>
          {user
            ? (
              <>
                <li>
                  <Link href='/profile'>
                    <a>Perfíl</a>
                  </Link>
                </li>
                <li>
                  <a href='/api/logout'>Salir</a>
                </li>
              </>)
            : (
              <li>
                <Link href='/api/login'>
                  <a>Ingresar</a>
                </Link>
              </li>
              )}
        </ul>
      </nav>
    </header>
  )
}

Header.propTypes = {
  user: PropTypes.object
}

export default Header
