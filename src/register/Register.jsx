import { Link } from 'react-router'
import './register.scss'

const Register = () => {
  return (
    <div className='register'>
        <div className="card">
            <div className="left">
                <h1>Hello World!</h1>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni asperiores magnam itaque voluptas tenetur, explicabo maxime animi minima, molestiae, non omnis dolorem vel nobis quasi nihil laboriosam dolores debitis quisquam!
                </p>
                <span>Already have an account?</span>
                <Link to="/login">
                <button>Login</button>
                </Link>
            </div>
            <div className="right">
                <h1>Register</h1>
                <form >
                    <input type="text" placeholder='Username' />
                    <input type="email" placeholder='Email' />
                    <input type="text" placeholder='Name' />
                    <input type="password" placeholder='Password' />
                    <button>Register</button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default Register