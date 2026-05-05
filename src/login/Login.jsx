import { Link } from 'react-router'
import './login.scss'

const Login = () => {
  return (
    <div className='login'>
        <div className="card">
            <div className="left">
                <h1>Hello World!</h1>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni asperiores magnam itaque voluptas tenetur, explicabo maxime animi minima, molestiae, non omnis dolorem vel nobis quasi nihil laboriosam dolores debitis quisquam!
                </p>
                <span>Want to create an account?</span>
                <Link to="/register">
                <button>Register</button>
                </Link>
                
            </div>
            <div className="right">
                <h1>Login</h1>
                <form >
                    <input type="text" placeholder='Username' />
                    <input type="password" placeholder='Password' />
                    <button>Login</button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default Login