const useAuth = () => {
    // Simulate authentication logic
    const isAuthenticated = true; // Change this to false to simulate unauthenticated state
    return isAuthenticated;

}

const withAuth = (WrappedComponent) => {

    const isAuthenticated = true; 

    //return (props) => {

    return WrappedComponent
}