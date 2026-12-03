import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div className="hf">
      <nav className="fxc jsb p2">
        <h2 className="clr0">LOGO</h2>
        <div>
          <Link
            to="/signup"
            className="bg20 b1 fsm px2 sh2 ml2"
            style={{ color: "silver", textDecoration: "none" }}
          >
            SignUp
          </Link>
          <Link
            to="/signin"
            className="bg20 b1 fsm px2 sh2 ml2"
            style={{ color: "silver", textDecoration: "none" }}
          >
            SignIn
          </Link>
        </div>
      </nav>
    </div>
  );
}