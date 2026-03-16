// import { useAuth } from "../store/authStore" 
// import { useNavigate } from "react-router"
// import { primaryBtn } from "../styles/common"

// function UserDashboard() {
//   //get logout function from auth store
//   const logout=useAuth(state=>state.Logout)
//   const navigate=useNavigate()

//   //perform logout and make it to navigate to login
//   const onLogout=async()=>{
//     //logout 
//     await logout()
//     //navigate
//     navigate("/Login")
//   }
//   return (
//     <div>
//       <button onClick={onLogout} className={primaryBtn}>Logout</button>
//     </div>
//   )
// }

// export default UserDashboard




// // read articles of all authors 
// // display them in form of grid of cards
// 1.card for extra small
// 2.cards for small
// 3.cards for medium 
// 4.cards for large screen ownwards









import { useAuth } from "../store/authStore"
import { useNavigate } from "react-router"
import { useEffect, useState } from "react"
import axios from "axios"

import {
  pageWrapper,
  pageTitleClass,
  primaryBtn,
  articleGrid,
  articleCardClass,
  articleTitle,
  articleExcerpt,
  articleMeta,
  emptyStateClass,
  loadingClass,
  errorClass
} from "../styles/common"

function UserDashboard() {

  const logout = useAuth((state)=>state.Logout)
  const navigate = useNavigate()

  const [articles,setArticles] = useState([])
  const [loading,setLoading] = useState(false)
  const [error,setError] = useState(null)

  // logout
  const onLogout = async () => {
    await logout()
    navigate("/Login")
  }

  // fetch articles
  const getArticles = async () => {
    setLoading(true)
    try{

      const res = await axios.get("http://localhost:4000/user-api/articles")

      console.log("API response:",res.data)

      if(res.data?.payload){
        setArticles(res.data.payload)
      }else{
        setArticles([])
      }

    }
    catch(err){
      console.log(err)
      setError(err.response?.data?.error)
    }
    finally{
      setLoading(false)
    }
  }

  useEffect(()=>{
    getArticles()
  },[])

  return (

    <div className={pageWrapper}>

      {/* header */}
      <div className="flex justify-between items-center mb-10">
        <h1 className={pageTitleClass}>Articles</h1>

        <button onClick={onLogout} className={primaryBtn}>
          Logout
        </button>
      </div>


      {/* loading */}
      {loading && (
        <p className={loadingClass}>Loading articles...</p>
      )}


      {/* error */}
      {error && (
        <p className={errorClass}>{error}</p>
      )}


      {/* empty state */}
      {!loading && articles.length === 0 && (
        <p className={emptyStateClass}>
          No articles available
        </p>
      )}


      {/* articles grid */}
      {!loading && articles.length > 0 && (

        <div className={articleGrid}>

          {articles.map((article)=>(
            <div
              key={article._id}
              className={articleCardClass}
              onClick={()=>navigate(`/article/${article._id}`)}
            >

              <h2 className={articleTitle}>
                {article.title}
              </h2>

              <p className={articleExcerpt}>
                {article.content?.slice(0,120)}...
              </p>

              <p className={articleMeta}>
                Author : {article.author}
              </p>

            </div>
          ))}

        </div>

      )}

    </div>
  )
}

export default UserDashboard