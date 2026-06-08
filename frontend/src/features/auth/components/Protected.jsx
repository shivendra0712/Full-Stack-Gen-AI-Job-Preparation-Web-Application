import { useAuth } from "../hooks/useAuth"
import {  Navigate } from "react-router-dom"


const Protected = () => {
    const { user, loading } = useAuth()
    
    if(loading) {
        return (<main><h1>Loading.......</h1></main>)
    }

    console.log("User in Protected component", user);
    if (!user) {
        return <Navigate to="/login" replace />;
    }

  return (
    <div>Protected</div>
  )
}

export default Protected