// Write your code here

import './index.css'
import Header from '../Header'

const NotFound = () => (
  <>
    <Header />
    <div className="contianer">
      <img
        src="https://assets.ccbp.in/frontend/react-js/not-found-img.png"
        className="img"
        alt="not found"
      />
      <h1 className="h1">Lost your way?</h1>
      <p className="p">
        Sorry, we cannot find that page. You will find lots to explore on the
        home page
      </p>
    </div>
  </>
)

export default NotFound
