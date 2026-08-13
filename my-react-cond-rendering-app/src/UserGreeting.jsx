import propTypes from "prop-types"
function UserGreeting(props){

        if(props.isLoggedIn)
        {
            return <h2 className="Wel-msg">Welcome {props.username}</h2>
        }
        return <h2 className="login-prompt">Please log in to Continue</h2>

}
UserGreeting.propTypes={
    isLoggedIn: propTypes.bool,
    username: propTypes.string

}

UserGreeting.defaultProps={
    isLoggedIn: false,
    username: "Guest"

}

export default UserGreeting