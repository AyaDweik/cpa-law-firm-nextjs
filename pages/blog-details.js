import React, { Component } from 'react';
// import { useState } from "react";
import BlogSidebar from '../components/Blog/BlogSidebar';
import Footer from '../components/Layouts/Footer';
import firebase from 'firebase/app'
import 'firebase/firestore'
import '../Firebase/initfirebase';

class BlogDetails extends Component {
    state = {
        collapsed: true,
    };
// ======================== function to get the doc id and fetch the data from firebase=======================

    getUrl  ()  {
        
        const myUrl = window.location.href;
        // console.log("Current URL is : ", myUrl);
                
        let url = new URL(myUrl);
        let search_params = url.searchParams; 
        let docId = search_params.get('id');
   
        // console.log('The Doc id = ', docId);
        // const [blogDetails,setBlogDetails] = useState([]);
    //Fetching the data from firebase 
    var tutorialsRef = firebase.firestore().collection("blog");
    
   

        // – Read collection once using get():
        var tutorialsRef = firebase.firestore().collection("blog");
        tutorialsRef.onSnapshot(function(snapshot) {

            snapshot.docChanges().forEach(function(change)
             {
        
              var info = change.doc.data();
              if(change.doc.id == docId)
              {
                // setBlogDetails(info);
                console.log("Blog Title from database : ",info.blog_title);
                document.getElementById("myTitle").innerHTML = info.blog_title;
                document.getElementById("category").innerHTML = info.blogCategory; 
                document.getElementById("publishDate").innerHTML = " "+info.puplishDate;
                document.getElementById("pg1").innerHTML = info.first_paragraph;
                document.getElementById("pg2").innerHTML = info.second_paragraph;
                document.getElementById("highlight").innerHTML = info.highlightPg;
                
              }

             
            
             
            });
           
        
          });





         
            
        


    }
    

    toggleNavbar = () => {
        this.setState({
            collapsed: !this.state.collapsed,
        });
    }

    componentDidMount() {
        this._isMounted = true;
        let elementId = document.getElementById("navbar");
        document.addEventListener("scroll", () => {
            if (window.scrollY > 170) {
                elementId.classList.add("is-sticky");
            } else {
                elementId.classList.remove("is-sticky");
            }
        });
        window.scrollTo(0, 0);
        this.getUrl();
    }
    render() {
        const { collapsed } = this.state;
        // const {blogDetails} = this.getUrl
        // console.log("Blog Details : ", BlogDetails.blog_title);
        const classOne = collapsed ? 'collapse navbar-collapse' : 'navbar-collapse collapse show';
        const classTwo = collapsed ? 'navbar-toggler navbar-toggler-right collapsed' : 'navbar-toggler navbar-toggler-right';
        return (
            <>
                <nav id="navbar" className="navbar navbar-expand-lg navbar-style-one navbar-light bg-light">
                    <div className="container">
                        {
                                
                        
                        
                         <a className="navbar-brand" href="/">
                          
                          <h2 className='logo-h2'> بهار للمحاسبة</h2>
                        </a>

                        /*

                        <button 
                            onClick={this.toggleNavbar}
                            className={classTwo}  
                            type="button" 
                            data-toggle="collapse" 
                            data-target="#navbarSupportedContent" 
                            aria-controls="navbarSupportedContent" 
                            aria-expanded="false" 
                            aria-label="Toggle navigation"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>

                        <div className={classOne} id="navbarSupportedContent">
                            <ul className="navbar-nav ms-auto">
                                <li className="nav-item"><a className="nav-link" href="/#home">Home</a></li>
                                <li className="nav-item"><a className="nav-link" href="/#about">About</a></li>
                                <li className="nav-item"><a className="nav-link" href="/#features">Features</a></li>
                                <li className="nav-item"><a className="nav-link" href="/#testimonials">Testimonials</a></li>
                                <li className="nav-item"><a className="nav-link" href="/#pricing">Pricing</a></li>
                                <li className="nav-item"><a className="nav-link" href="/#blog">News</a></li>
                                <li className="nav-item"><a className="nav-link" href="/#contact">Contact</a></li>
                            </ul>

                            <ul className="others-option">
                                <li><a href="/signin" className="btn btn-primary">sign in</a></li>
                            </ul>
                        </div> */}
                    </div>
                </nav>

                <section className="page-title-area jarallax">
                    <div className="container">
                        <h2 id="category" ></h2>
                    </div>
                </section>

                <section className="blog-details-area ptb-100">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-8 col-md-12">
                                <div className="blog-details">
                                    <div className="post-image">
                                        <img src="/images/blog-details.jpg" alt="image" />
                                    </div>

                                    <h3 id="myTitle"></h3>

                                    <div className="blog-meta">
                                        <ul>
                                            {/* <li><i className="fas fa-user"></i> <a href="#">Admin</a></li> */}
                                            <li><i className="far fa-clock"  id="publishDate"></i> </li>
                                            {/* <li><i className="far fa-comment-dots"></i> <a href="#">6 Comments</a></li> */}
                                            {/* <li><i className="fas fa-folder-open"></i> <a href="#">Event</a></li> */}
                                        </ul>
                                    </div>
                                    
                                    <p id="pg1">There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in that some form by injected humour or randomised words which don’t look even slightly believable. If you are going to use a passage of Lorem Ipsum you need to be sure there isn’t anything of embarrassing. There are many that an variations of passages of Lorem Ipsum available but the majority have suffered alteration in that some form by a injected humour or randomised words which don’t look even of slightly believable. If you are going to use a the passage of Lorem Ipsum you need to be sure there isn’t anything embarrassing.</p>

                                    <blockquote className="blockquote">
                                        <p id="highlight">There are many variations of passages of Lorem the Ipsum available but the that as that majority have is suffered alteration.</p>
                                    </blockquote>

                                    <p id="pg2">There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in that some form by injected humour or randomised words which don’t look even slightly believable. If you are going to use a passage of Lorem Ipsum you need to be sure there isn’t anything of embarrassing.</p>

                                   
                                </div>
                                
                                <div className="post-tag-media">
                                    <div className="row h-100 align-items-center">
                                        <div className="col-lg-6 col-md-7">
                                            {/* <ul className="tag">
                                                <li><span>Tags:</span></li>
                                                <li><a href="#">Event,</a></li>
                                                <li><a href="#">App,</a></li>
                                                <li><a href="#">Software</a></li>
                                            </ul> */}
                                        </div>

                                        <div className="col-lg-6 col-md-5">
                                            <ul className="social-share">
                                                <li><span>Share on:</span></li>
                                                <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                                                <li><a href="#"><i className="fab fa-linkedin"></i></a></li>
                                                {/* <li><a href="#"><i className="fab fa-instagram"></i></a></li> */}
                                                {/* <li><a href="#"><i className="fab fa-linkedin"></i></a></li> */}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
{/* 
                                <div id="comments" className="comments-area">
                                    <h2 className="comments-title">3 Comments</h2>

                                    <ol className="comment-list">
                                        <li className="comment">
                                            <article className="comment-body">
                                                <footer className="comment-meta">
                                                    <div className="comment-author vcard">
                                                        <img src="/images/author1.jpg" alt="image" className="avatar" />
                                                        <b className="fn">John Smith</b>
                                                        <span className="says">says:</span>
                                                    </div>

                                                    <div className="comment-metadata">
                                                        <a href="#">
                                                            March 28, 2019 at 7:16 am
                                                        </a>
                                                    </div>
                                                </footer>

                                                <div className="comment-content">
                                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante. It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
                                                </div>

                                                <div className="reply">
                                                    <a href="#" rel="nofollow" className="comment-reply-link">Reply</a>
                                                </div>
                                            </article>

                                            <ol className="children">
                                                <li className="comment">
                                                    <article className="comment-body">
                                                        <footer className="comment-meta">
                                                            <div className="comment-author vcard">
                                                                <img src="/images/author2.jpg" alt="image" className="avatar" />
                                                                <b className="fn">Steven Warner</b>
                                                                <span className="says">says:</span>
                                                            </div>

                                                            <div className="comment-metadata">
                                                                <a href="#">
                                                                    March 28, 2019 at 7:16 am
                                                                </a>
                                                            </div>
                                                        </footer>

                                                        <div className="comment-content">
                                                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante. It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
                                                        </div>

                                                        <div className="reply">
                                                            <a href="#" rel="nofollow" className="comment-reply-link">Reply</a>
                                                        </div>
                                                    </article>
                                                </li>
                                            </ol>
                                        </li>

                                        <li className="comment">
                                            <article className="comment-body">
                                                <footer className="comment-meta">
                                                    <div className="comment-author vcard">
                                                        <img src="/images/author3.jpg" alt="image" className="avatar" />
                                                        <b className="fn">John Smith</b>
                                                        <span className="says">says:</span>
                                                    </div>

                                                    <div className="comment-metadata">
                                                        <a href="#">
                                                            March 28, 2019 at 7:16 am
                                                        </a>
                                                    </div>
                                                </footer>

                                                <div className="comment-content">
                                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante. It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
                                                </div>

                                                <div className="reply">
                                                    <a href="#" rel="nofollow" className="comment-reply-link">Reply</a>
                                                </div>
                                            </article>
                                        </li>
                                    </ol>

                                    <div id="respond" className="comment-respond">
                                        <h3 className="comment-reply-title">Leave a Reply</h3>

                                        <form id="commentform" className="comment-form">
                                            <p className="comment-notes">Your email address will not be published.</p>
                                            
                                            <p className="comment-form-comment">
                                                <textarea id="comment" placeholder="Comment" cols="45" rows="4" />
                                            </p>
                                            <p className="comment-form-author">
                                                <input id="author" placeholder="Name" type="text" />
                                            </p>
                                            <p className="comment-form-email">
                                                <input id="email" placeholder="Email"  type="text" />
                                            </p>
                                            <p className="comment-form-url">
                                                <input id="url" placeholder="Website" type="text" />
                                            </p>
                                            <p className="form-submit">
                                                <input name="submit" type="submit" id="submit" className="submit" value="Post Comment" />
                                            </p>
                                        </form>
                                    </div>
                                </div> */}
                            </div>

                            <div className="col-lg-4 col-md-12">
                                <BlogSidebar />
                            </div>
                        </div>
                    </div>
                </section>
                
                <Footer />
            </>
        );
    }
}

export default BlogDetails;
