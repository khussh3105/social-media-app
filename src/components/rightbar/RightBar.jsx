import './rightbar.scss'

const RightBar = () => {
  return (
    <div className='rightBar'>
      <div className="container">
        <div className="item">
          <span>Suggesions for you</span>
          <div className="user">
            <div className="userInfo">
              <img src="https://images.pexels.com/photos/29148928/pexels-photo-29148928.jpeg" alt="" />
              <span>Austin Morgan</span>
            </div>
            <div className="buttons">
              <button>Accept</button>
              <button>Reject</button>
            </div>
          </div>
          <div className="user">
            <div className="userInfo">
              <img src="https://images.pexels.com/photos/29148928/pexels-photo-29148928.jpeg" alt="" />
              <span>Austin Morgan</span>
            </div>
            <div className="buttons">
              <button>Accept</button>
              <button>Reject</button>
            </div>
          </div> 
        </div>
        <div className="item">
          <span>Latest Activities</span>
          <div className="user">
            <div className="userInfo">
              <img src="https://images.pexels.com/photos/29148928/pexels-photo-29148928.jpeg" alt="" />
              <p>
                <span>Austin Morgan</span>
              </p>
            </div>
            <span className='act'>liked your post</span>
          </div>
          <div className="user">
            <div className="userInfo">
              <img src="https://images.pexels.com/photos/29148928/pexels-photo-29148928.jpeg" alt="" />
              <p>
                <span>Austin Morgan</span> 
              </p>
            </div>
            <span className='act'>commented on your post</span>
          </div>
          <div className="user">
            <div className="userInfo">
              <img src="https://images.pexels.com/photos/29148928/pexels-photo-29148928.jpeg" alt="" />
              <p>
                <span>Austin Morgan</span> 
              </p>
            </div>
            <span className='act'>sent you a post</span>
          </div>
        </div>
        <div className="item">
          <span>Online Friends</span>
          <div className="user">
            <div className="userInfo">
              <img src="https://images.pexels.com/photos/29148928/pexels-photo-29148928.jpeg" alt="" />
              <div className='online' />
                <span>Austin Morgan</span>
            </div>
          </div>
          <div className="user">
            <div className="userInfo">
              <img src="https://images.pexels.com/photos/29148928/pexels-photo-29148928.jpeg" alt="" />
              <div className='online' />
                <span>Austin Morgan</span>
            </div>
          </div>
          <div className="user">
            <div className="userInfo">
              <img src="https://images.pexels.com/photos/29148928/pexels-photo-29148928.jpeg" alt="" />
              <div className='online' />
                <span>Austin Morgan</span>
            </div>
          </div>
          <div className="user">
            <div className="userInfo">
              <img src="https://images.pexels.com/photos/29148928/pexels-photo-29148928.jpeg" alt="" />
              <div className='online' />
                <span>Austin Morgan</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RightBar