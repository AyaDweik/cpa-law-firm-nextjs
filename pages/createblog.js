// import { useState, useEffect } from 'react'
// import { v4 as uuidv4 } from 'uuid';
// import {db,storage,serverTimestamp} from '../Firebase/initfirebase';

// import React from 'react'

// const createblog = () => {


    // const [blogTitle,setTitle] = useState('');
    // const [meta_title,setMeta_title] = useState('');
    // const [meta_description,setMeta_description] = useState('');
    // const [meta_keywords,setMeta_keywords] = useState('');
    // const [first_paragraph,setFirst_paragraph] = useState('');
    // const [highlightPg,setHighlightPg] = useState('');
    // const [second_paragraph,setSecond_paragraph] = useState('');
    // const [blogCategory,setBlogCategory] = useState('');
   
    // const [imageAsFile, setImageAsFile] = useState('');
    // const [imageAsUrl, setImageAsUrl] = useState();
    // const [imageTwoAsFile, setImageTwoAsFile] = useState('');
    // const [imageTwoAsUrl, setImageTwoAsUrl] = useState();


//     useEffect(()=>{
//         if(imageAsUrl){
//             try{
//                  db.collection('blogs').add({
//                     blogTitle,
//                     first_paragraph,
//                   imageUrl:url,
//                   postedBy:user.uid,
//                   createdAt:serverTimestamp()
//               })
//               M.toast({html: 'Blog Created',classes:"green"})   
//             }catch(err){
//                 M.toast({html:'error creating blog',classes:"red"})    
//             }
              

//         }
//     },[imageAsUrl])

//     const handleSubmit = ()=>{
//         if (!blogTitle || !first_paragraph || !imageAsFile){
//             M.toast({html: 'please add all the fields',classes:"red"})    
//             return
//         }
//        var uploadTask = storage.ref().child(`image/${uuidv4()}`).put(imageAsFile)
//        uploadTask.on('state_changed', 
//        (snapshot) => {
//          var progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
//          if(progress == '100') M.toast({html: 'Image Uploaded',classes:"green"})    
         
//        }, 
//        (error) => {
//         M.toast({html: error.message,classes:"red"}) 
//        }, 
//        () => {
       
//          uploadTask.snapshot.ref.getDownloadURL().then((downloadURL) => {
//            console.log('File available at', downloadURL);
//            setUrl(downloadURL)
            
//          });
//        }
//      );

//     }






//     return (
    //     <section className="login-area">
    //     <div className="d-table">
    //         <div className="d-table-cell">
    //             <div className="login-form">
    //                 <h3>أضف مقالة </h3>

    //                 <form id="blogForm"  onSubmit={()=>handleSubmit()} >
    //                     <div className="form-group row">
    //                     <div className="col col-lg-4">
    //                         <label htmlFor="blog_title">عنوان المقالة</label>
    //                     </div>
    //                     <div className="col col-lg-8">

    //                         <input type="text" className="form-control" placeholder="عنوان المقالة "  required={true} value ={blogTitle} onChange={e=>setTitle(e.target.value)}   />
                       
    //                    </div>
    //                     </div >

    //                     <div className="form-group row">
    //                         <div className="col col-lg-4">
    //                              <label htmlFor="meta_title">SEO - Meta Title</label>
    //                         </div>
    //                         <div className="col col-lg-8">
    //                             <input type = 'text' className="form-control text_form" cols="30" rows="4" placeholder="Meta_Title" required={true} id="meta_title" value ={meta_title} onChange={e=>setMeta_title(e.target.value)}  />

    //                         </div>
                           
    //                     </div>
    //                     <div className="form-group row">
    //                     <div className="col col-lg-4">
                            
    //                         <label htmlFor="mata_description">SEO - Meta Description</label>
    //                     </div>
    //                     <div className="col col-lg-8">

    //                         <input type = 'text' className="form-control" placeholder="Meta_Description" cols="30" rows="4" id= "meta_description" required={true} value ={meta_description} onChange={e=>setMeta_description(e.target.value)} />
                       
    //                     </div>
    //                     </div>
    //                     <div className="form-group row">
    //                     <div className="col col-lg-4">

                            
    //                         <label htmlFor="meta_keywords">SEO - Meta Keywords</label>

    //                     </div>

    //                     <div className="col col-lg-8">

    //                         <input type = 'text' className="form-control" cols="30" rows="4" id="meta_keywords" placeholder="meta_keywords" required={true} value ={meta_keywords} onChange={e=>setMeta_keywords(e.target.value)}   />

    //                     </div>
    //                     </div>
    //                     <div className="form-group row">
    //                         <div className="col center">

    //                         <select required={true} className="form-select form-select-lg mb-3 form-control myform " defaultValue={'DEFAULT'} aria-label="Default select example"  onChange={e=>setBlogCategory(e.target.value)} >
                           
    //                        <option value="DEFAULT" disabled className="select_title" > تصنيف المقالة 	&nbsp;	&nbsp;	&nbsp;&nbsp;&nbsp;	&#11167;</option>
    //                            <option value="رواتب">
    //                                رواتب
    //                             </option>
    //                            <option value="ضرائب">
    //                                 ضرائب
    //                             </option>
    //                            <option value="مراقب شركات">
    //                                مراقب شركات
    //                             </option>
    //                            <option value="ادارة حسابات">
    //                                ادارة حسابات
    //                             </option>
    //                            <option value="تدريب">
    //                                تدريب
    //                             </option>
    //                            <option value="قضاء">
    //                                قضاء
    //                             </option>
    //                            <option value="كورونا">
    //                                كورونا
    //                             </option>
    //                            <option value="هاي تك">
    //                                هاي تك
    //                             </option>
    //                        </select>

    //                         </div>
                       
                          

    //                     </div>

    //                     <div className="form-group">
    //                         <label>الفقرة الأولى</label>
    //                         <textarea className="form-control" cols="30" rows="4" required={true} id="first_paragraph" value ={first_paragraph} onChange={e=>setFirst_paragraph(e.target.value)}   />
    //                     </div>
    //                     <div className="form-group">
    //                         <label> النص الهايلايت</label>
    //                         <textarea className="form-control" cols="30" rows="4" required={true} id="highlightPg" value ={highlightPg} onChange={e=>setHighlightPg(e.target.value)}  />
    //                     </div>

    //                     <div className="form-group">
                            
    //                         <label>الفقرة الثانية</label>
    //                         <textarea className="form-control" cols="30" rows="4" required={true} id="second_paragraph" value ={second_paragraph} onChange={e=>setSecond_paragraph(e.target.value)}  />
    //                     </div>

    //                     <div className="form-group">

    //                         {/* <label for="add_picture">أضف صورة</label> */}
    //                         {/* <input type="file" name="myImage" class="custom-file-input" required={true} id="second_paragraph" id="addPicture"   onChange={handleImageAsFile} /> */}
                            
    //                         <postel title="   حجم الصورة (  600 , 860  ) px"  >

    //                         <input type="file" name="myImage" className="custom-file-input" required={true} id="second_paragraph" id="addPicture"   onChange={handleImageAsFile} />

    //                         </postel>
                            
    //                     </div>
    //                     <div className="form-group">

    //                         <postel title="   حجم الصورة (  235 , 330  ) px"  >

    //                             <input type="file" name="myImage" className="custom-file-input imgTwo" required={true} id="imageTwo" id="addImgTwo"   onChange={handleImageTwoAsFile} />

    //                         </postel>

    //                     </div>

    //                     <button type="submit" className="btn btn-primary">اضافة</button>

    //                     {/* <p>
    //                         <a href="/signup" className="pull-left">Create a new account</a>
                            
    //                         <a href="#" className="pull-right">Forgot your password?</a>
    //                     </p> */}
    //                 </form>
    //             </div>
    //         </div>
    //     </div>
    // </section>
//     )
// }

// export default createblog



////////////////////////////////////////////////////////////////////////////////////////////


// import { useState, useEffect } from 'react'
// import  { v4 as uuidv4 } from 'uuid';
// import {db,storage,serverTimestamp} from '../Firebase/initfirebase';

// const createblog = () => {



//     const [blogTitle,setBlogTitle] = useState('')
//     const [metaTitle,setMetaTitle] = useState('')
//     const [first_paragraph,setFirst_paragraph] = useState('')
//     const [second_paragraph,setSecond_paragraph] = useState('')
//     const [url,setUrl] = useState('')


//     return (
        // <>

        // <h1>Add Blog </h1>

        // <form onSubmit={()=>handleSubmit()}>
        
        // <label>blog title</label>
        // <input 
        // type='text'
        // value={blogTitle}
        // onChange={(e)=>setBlogTitle(e.target.value)}
        // />


        // <label>meta title</label>
        // <input 
        // type='text'
        // value={metaTitle}
        // onChange={(e)=>setMetaTitle(e.target.value)}
        // />


        // <label>first paragraph</label>
        // <input 
        // type='text'
        // value={first_paragraph}
        // onChange={(e)=>setFirst_paragraph(e.target.value)}
        // />



        // <label>second paragraph</label>
        // <input 
        // type='text'
        // value={second_paragraph}
        // onChange={(e)=>setSecond_paragraph(e.target.value)}
        // />



        // <div >
        //                  <div>
        //                     <span>File</span>
        //                      <input type="file"  onChange={(e)=>setImage(e.target.files[0])} />
        //                </div>
        //                 <div>
        //                     <input  type="text" />
        //                  </div>
        //          </div>

        //          <button 
        //          type='submit'
        //          >Submit</button>
        






        // <label></label>
        
        
        
        
        
        // </form>



        // </>
//     )
// }

// export default createblog






////////////////////////////////////////////////////////////////////////





import {useState,useEffect} from 'react'
import { v4 as uuidv4 } from 'uuid';
import {db,storage,serverTimestamp} from '../Firebase/initfirebase'

export default function createblog({user}) {
    const [title,setTitle] = useState('')
    const [body,setBody] = useState('')
    const [image,setImage] = useState(null)
    const [url,setUrl] = useState('')

    useEffect(()=>{
        if(url){
            try{
                 db.collection('blogs').add({
                  title,
                  body,
                  imageUrl:url,
                  postedBy:user.uid,
                  createdAt:serverTimestamp()
              })
              M.toast({html: 'Blog Created',classes:"green"})   
            }catch(err){
                M.toast({html:'error creating blog',classes:"red"})    
            }
              

        }
    },[url])

    const SubmitDetails = ()=>{
        if (!title || !body || !image){
            M.toast({html: 'please add all the fields',classes:"red"})    
            return
        }
       var uploadTask = storage.ref().child(`image/${uuidv4()}`).put(image)
       uploadTask.on('state_changed', 
       (snapshot) => {
         var progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
         if(progress == '100') M.toast({html: 'Image Uploaded',classes:"green"})    
         
       }, 
       (error) => {
        M.toast({html: error.message,classes:"red"}) 
       }, 
       () => {
       
         uploadTask.snapshot.ref.getDownloadURL().then((downloadURL) => {
           console.log('File available at', downloadURL);
           setUrl(downloadURL)
            
         });
       }
     );

    }
    return (
        <div className="input-field rootdiv">
            <h3>Create A Blog !!</h3>
            <input
            type="text"
            value={title}
            placeholder="Title"
            onChange={(e)=>setTitle(e.target.value)}
            
            />
            <textarea
             type="text"
             value={body}
             placeholder="body"
             onChange={(e)=>setBody(e.target.value)}
            
            />
             <div className="file-field input-field">
                <div className="btn #fb8c00 orange darken-1">
                    <span>File</span>
                    <input type="file"  onChange={(e)=>setImage(e.target.files[0])} />
                </div>
                <div className="file-path-wrapper">
                    <input className="file-path validate" type="text" />
                </div>
             </div>
             <button className="btn #fb8c00 orange darken-1" onClick={()=>SubmitDetails()}>Submit Post</button>

             <style jsx>
                 {`
                 
                 .rootdiv{
                     margin:30px auto;
                     max-width:600px;
                     padding:20px;
                     text-align:center;
                 }
                 `}
             </style>

        </div>
    )
}










