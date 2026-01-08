import React from 'react'

const Sidebar = () => {
  return (
    <>
        <div className="sidebar">
          <div>
            <h5>Brands</h5>
            <ul>
              <li>
                <input type="checkbox" name="brand" id="" />
                &nbsp;Samsung
              </li>
            </ul>
          </div>
          <div className="sidebar-options">
            <h5>Quality</h5>
            <ul>
              <li>
                <input type="checkbox" name="quality" id="" />
                &nbsp;Best quality
              </li>
              <li>
                <input type="checkbox" name="quality" id="" />
                &nbsp;Best quality
              </li>
            </ul>
          </div>
        </div>
    </>
  )
}

export default Sidebar