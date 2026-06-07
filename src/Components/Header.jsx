import React from 'react'
import {Link} from 'react-router-dom';
function Header() {
  return (
    <div>
      <nav>
     <Link to='/'> Home</Link>
     <Link to='/add-record/'> add-record</Link>
     <Link to='/edit-record/'> edit-record</Link>
     <Link to='/detail/'> record-details</Link>
      </nav>
    </div>
  )
}

export default Header;
