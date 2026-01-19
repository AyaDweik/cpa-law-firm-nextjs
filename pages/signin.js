import React, { Component } from 'react';
import { useState } from "react";
import firebase from 'firebase/app'
import 'firebase/firestore'
import '../Firebase/initfirebase';
import 'firebase/storage'


const Signin =()  =>  {
   
        
   

  
  
    
           
            const [blogTitle,setTitle] = useState('');
            const [meta_title,setMeta_title] = useState('');
            const [meta_description,setMeta_description] = useState('');
            const [meta_keywords,setMeta_keywords] = useState('');
            const [first_paragraph,setFirst_paragraph] = useState('');
            const [highlightPg,setHighlightPg] = useState('');
            const [second_paragraph,setSecond_paragraph] = useState('');
            const [blogCategory,setBlogCategory] = useState('');
           
            const [imageAsFile, setImageAsFile] = useState('');
            const [imageAsUrl, setImageAsUrl] = useState();
            const [imageTwoAsFile, setImageTwoAsFile] = useState('');
            const [imageTwoAsUrl, setImageTwoAsUrl] = useState();
//=================== Uploading image as a file========================= 
            // console.log(imageAsFile)
 const handleImageAsFile = (e) => {
      const image = e.target.files[0]
      setImageAsFile(imageFile => (image))
  }

  const handleImageTwoAsFile  = (e) => {
    const image2 = e.target.files[0]
    setImageTwoAsFile(imageFile => (image2))
    console.log('Added img 2 :-)');
}
 
// =================================== Handling the submit Button ========================
  const handleSubmit = (e)=>{
                e.preventDefault();
                const now = new Date();
                console.log(now.toDateString());
                const storage = firebase.storage();
    
               
//==================================== Image Upload Goes Here======================================== ...
            if(imageAsFile === '' ) {
                console.error(`not an image, the image file is a ${typeof(imageAsFile)}`)
            }
            const uploadTask = storage.ref(`/images/${imageAsFile.name}`).put(imageAsFile)

            //initiates the firebase side uploading 
            uploadTask.on('state_changed', 
            (snapShot) => {
                //takes a snap shot of the process as it is happening
                console.log(snapShot)
            }, (err) => {
                //catches the errors
                console.log(err)
            }, () => {
                // gets the functions from storage refences the image storage in firebase by the children
                // gets the download url then sets the image from firebase as the value for the imgUrl key:
                storage.ref('images').child(imageAsFile.name).getDownloadURL()
                .then(fireBaseUrl => {
                setImageAsUrl(prevObject => ({...prevObject, imgUrl: fireBaseUrl}))
                })
            })

 //==================================== Image Upload Goes Here======================================== ...
            if(imageTwoAsFile === '' ) {
                console.error(`not an image, the image file is a ${typeof(imageTwoAsFile)}`)
            }
            const uploadTask2 = storage.ref(`/images2/${imageTwoAsFile.name}`).put(imageTwoAsFile)

            //initiates the firebase side uploading 
            uploadTask2.on('state_changed', 
            (snapShot) => {
                //takes a snap shot of the process as it is happening
                console.log(snapShot)
            }, (err) => {
                //catches the errors
                console.log(err)
            }, () => {
                // gets the functions from storage refences the image storage in firebase by the children
                // gets the download url then sets the image from firebase as the value for the imgUrl key:
                storage.ref('images2').child(imageTwoAsFile.name).getDownloadURL()
                .then(fireBaseUrl => {
                setImageTwoAsUrl(prevObject => ({...prevObject, imgUrl: fireBaseUrl}))
                })
            })
            //Sending the data to the firebase 

            const sendData = ()=>{
                
                 try{
                        firebase
                                    .firestore()
                                    .collection('blog')
                                    .add({
                                        blog_title:blogTitle,
                                        meta_title: meta_title,
                                        meta_description : meta_description,
                                        meta_keywords : meta_keywords,
                                        blogCategory:blogCategory,
                                        first_paragraph : first_paragraph,
                                        highlightPg : highlightPg,
                                        second_paragraph: second_paragraph,
                                        // addPicture : addPicture,
                                        puplishDate : now.toDateString(),
                                        blog_picture: imageAsUrl,
                                        blog_Main_picture: imageTwoAsUrl,
                                        createdAt:serverTimestamp(),






                                            
                                    })
                                    
                                    .then(alert('تم ارسال الرسالة بنجاح'))
                    
                                    setTitle('')
                                    setMeta_title('')
                                    setMeta_keywords('')
                                    setMeta_description('')
                                    setFirst_paragraph('')
                                    setSecond_paragraph('')
                                    setHighlightPg('')
                                    setBlogCategory('')
                                    setImageAsFile('')
                                    setImageTwoAsFile('')
                                    //   setAddPicture('')

                                    
                    
                                    
                    
                                }
                                catch(error){
                                    console.log(error);
                                    alert('لم يتم ارسال الرسالة بسبب عطل ما , حاول مرة اخرى')
                                }
                                
                            }
                            sendData();
                    
                            
                        
                        
            }
        
            
       
       
        
       
        return (
            <section className="login-area">
                <div className="d-table">
                    <div className="d-table-cell">
                        <div className="login-form">
                            <h3>أضف مقالة </h3>

                            <form id="blogForm"  onSubmit={handleSubmit} >
                                <div className="form-group row">
                                <div className="col col-lg-4">
                                    <label htmlFor="blog_title">عنوان المقالة</label>
                                </div>
                                <div className="col col-lg-8">

                                    <input type="text" className="form-control" placeholder="عنوان المقالة "  required={true} value ={blogTitle} onChange={e=>setTitle(e.target.value)}   />
                               
                               </div>
                                </div >

                                <div className="form-group row">
                                    <div className="col col-lg-4">
                                         <label htmlFor="meta_title">SEO - Meta Title</label>
                                    </div>
                                    <div className="col col-lg-8">
                                        <input type = 'text' className="form-control text_form" cols="30" rows="4" placeholder="Meta_Title" required={true} id="meta_title" value ={meta_title} onChange={e=>setMeta_title(e.target.value)}  />

                                    </div>
                                   
                                </div>
                                <div className="form-group row">
                                <div className="col col-lg-4">
                                    
                                    <label htmlFor="mata_description">SEO - Meta Description</label>
                                </div>
                                <div className="col col-lg-8">

                                    <input type = 'text' className="form-control" placeholder="Meta_Description" cols="30" rows="4" id= "meta_description" required={true} value ={meta_description} onChange={e=>setMeta_description(e.target.value)} />
                               
                                </div>
                                </div>
                                <div className="form-group row">
                                <div className="col col-lg-4">

                                    
                                    <label htmlFor="meta_keywords">SEO - Meta Keywords</label>

                                </div>

                                <div className="col col-lg-8">

                                    <input type = 'text' className="form-control" cols="30" rows="4" id="meta_keywords" placeholder="meta_keywords" required={true} value ={meta_keywords} onChange={e=>setMeta_keywords(e.target.value)}   />

                                </div>
                                </div>
                                <div className="form-group row">
                                    <div className="col center">

                                    <select required={true} className="form-select form-select-lg mb-3 form-control myform " defaultValue={'DEFAULT'} aria-label="Default select example"  onChange={e=>setBlogCategory(e.target.value)} >
                                   
                                   <option value="DEFAULT" disabled className="select_title" > تصنيف المقالة 	&nbsp;	&nbsp;	&nbsp;&nbsp;&nbsp;	&#11167;</option>
                                       <option value="رواتب">
                                           رواتب
                                        </option>
                                       <option value="ضرائب">
                                            ضرائب
                                        </option>
                                       <option value="مراقب شركات">
                                           مراقب شركات
                                        </option>
                                       <option value="ادارة حسابات">
                                           ادارة حسابات
                                        </option>
                                       <option value="تدريب">
                                           تدريب
                                        </option>
                                       <option value="قضاء">
                                           قضاء
                                        </option>
                                       <option value="كورونا">
                                           كورونا
                                        </option>
                                       <option value="هاي تك">
                                           هاي تك
                                        </option>
                                   </select>

                                    </div>
                               
                                  

                                </div>

                                <div className="form-group">
                                    <label>الفقرة الأولى</label>
                                    <textarea className="form-control" cols="30" rows="4" required={true} id="first_paragraph" value ={first_paragraph} onChange={e=>setFirst_paragraph(e.target.value)}   />
                                </div>
                                <div className="form-group">
                                    <label> النص الهايلايت</label>
                                    <textarea className="form-control" cols="30" rows="4" required={true} id="highlightPg" value ={highlightPg} onChange={e=>setHighlightPg(e.target.value)}  />
                                </div>

                                <div className="form-group">
                                    
                                    <label>الفقرة الثانية</label>
                                    <textarea className="form-control" cols="30" rows="4" required={true} id="second_paragraph" value ={second_paragraph} onChange={e=>setSecond_paragraph(e.target.value)}  />
                                </div>

                                <div className="form-group">

                                    {/* <label for="add_picture">أضف صورة</label> */}
                                    {/* <input type="file" name="myImage" class="custom-file-input" required={true} id="second_paragraph" id="addPicture"   onChange={handleImageAsFile} /> */}
                                    
                                    <postel title="   حجم الصورة (  600 , 860  ) px"  >

                                    <input type="file" name="myImage" className="custom-file-input" required={true} id="second_paragraph" id="addPicture"   onChange={handleImageAsFile} />

                                    </postel>
                                    
                                </div>
                                <div className="form-group">

                                    <postel title="   حجم الصورة (  235 , 330  ) px"  >

                                        <input type="file" name="myImage" className="custom-file-input imgTwo" required={true} id="imageTwo" id="addImgTwo"   onChange={handleImageTwoAsFile} />

                                    </postel>

                                </div>

                                <button type="submit" className="btn btn-primary">اضافة</button>

                                {/* <p>
                                    <a href="/signup" className="pull-left">Create a new account</a>
                                    
                                    <a href="#" className="pull-right">Forgot your password?</a>
                                </p> */}
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        );
    
}

export default Signin;
