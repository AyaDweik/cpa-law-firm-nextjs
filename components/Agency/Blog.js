import React, { Component, useEffect } from 'react';
import Link from 'next/link';
import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import firebase from 'firebase/app'
import 'firebase/firestore'
import '../../Firebase/initfirebase';


var tutorialsRef = firebase.firestore().collection("blog");
function useBlogs() {

    const[blogs,setBlogs] = useState([]);
   

    useEffect(() => {

        // – Read collection once using get():
tutorialsRef.onSnapshot(function(snapshot) {

    snapshot.docChanges().forEach(function(change)
     {

      var info = change.doc.data();
      var docId = change.doc.id;
      console.log("Blog from firebase :  ", info);
      info["id"] = docId;
     
      

      

        setBlogs([...blogs,info])
     
     
    });

  });


    }, [])
    

   
    return blogs
  
}


    
const Blog= () =>  {
    
    const blogs = useBlogs()
   
        return (
            <section id="blog" className="blog-area blog-section ptb-100" >
                <div className="container">
                    <div className="section-title">
                        <h2>أحدث المقالات</h2>
                        
                        <p>Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.</p>
                    </div>

                    <div className="row justify-content-center">

                    {
                           blogs.map(blog =>
                           {
                              return(
                                   <div className="col-lg-4 col-md-6" key={blog.id} >
                           
                            <div className="single-blog-post">
                                <div className="image">
                                    <img src={blog.blog_picture.imgUrl} alt="image" />
                                </div>

                                <div className="blog-post-content">
                                    <h3>
                                      
                                            <h3>{blog.blog_title} {blog.blogCategory}</h3>
                                      
                                    </h3>
                                    <p>{blog.first_paragraph}</p>
                                    <p>{blog.puplishDate}</p>

                                    <Link href={{
                                                     pathname: "/blog-details",
                                                    query: { id: blog.id },
                                                 }}>
                                                 <a className="read-more-btn">اقرأ المزيد </a>
                                    </Link>
                                </div>
                            </div>
                        </div>
                              );
                            
                            
                            })
                       } 
                       
                       


                    </div>
                </div>
            </section>
        );
    }


export default Blog;







// const Blog = ({Allblogs})=>{




//     const [blogs,setblogs] = useState(Allblogs)
//     const [end,setEnd] = useState(false)
//     const loadMore = async ()=>{
//       const last  = blogs[blogs.length-1]
//       const res = await  db.collection('blog')
//       .orderBy('createdAt','desc')
//       .startAfter(new Date(last.createdAt))
//       .limit(3)
//       .get()
//       const newblogs = res.docs.map(docSnap=>{
//         return {
//          ...docSnap.data(),
//          createdAt:docSnap.data().createdAt.toMillis(),
//          id:docSnap.id
//        }
//       })
//       setblogs(blogs.concat(newblogs))
 
//       if(newblogs.length < 3){
//         setEnd(true)
//       }
//     }



// return (

//     <section id="blog" className="blog-area blog-section ptb-100" >
//     <div className="container">
//         <div className="section-title">
//             <h2>أحدث المقالات</h2>
            
//             <p>Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.</p>
//         </div>

//         <div className="row justify-content-center">

//         {blogs?
//                blogs.map(blog =>
//                {
//                   return(
//                        <div className="col-lg-4 col-md-6" key={blog.id} >
               
//                 <div className="single-blog-post">
//                     <div className="image">
//                         <img src={blog.blog_picture.imgUrl} alt="image" />
//                     </div>

//                     <div className="blog-post-content">
//                         <h3>
                          
//                                 <h3>{blog.blog_title} {blog.blogCategory}</h3>
                          
//                         </h3>
//                         <p>{blog.first_paragraph}</p>
//                         <p>{blog.puplishDate}</p>

//                         <Link href={{
//                                          pathname: "/blog-details",
//                                         query: { id: blog.id },
//                                      }}>
//                                      <a className="read-more-btn">اقرأ المزيد </a>
//                         </Link>
//                     </div>
//                 </div>
//             </div>
//                   );
                                    
                
//                 }):'loading...'
           
//             }
           


//         </div>
//     </div>
            
// </section>






// )



// }
// export default Blog




// export async function getServerSideProps(context) {
//     const querySnap =await  db.collection('blog').orderBy('createdAt',"desc")
//     .limit(3)
//     .get()
//     const Allblogs =  querySnap.docs.map(docSnap=>{
//       return {
//         ...docSnap.data(),
//         createdAt:docSnap.data().createdAt.toMillis(),
//         id:docSnap.id
//       }
//     })
  
  
//     return {
//       props: {Allblogs}, // will be passed to the page component as props
//     }
//   }













