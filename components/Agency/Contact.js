import React, { Component } from 'react';
import { useState } from 'react'
import firebase from 'firebase/app'
import 'firebase/firestore'
import '../../Firebase/initfirebase';


 const Contact = () => {


    const [name,setName] = useState('');
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const [msg, setMsg] = useState('');


    const handleSubmit = (e)=>{

        e.preventDefault();

        const sendData = ()=>{

            try{
                firebase
                .firestore()
                .collection('contacts')
                .doc()
                .set({
                    name:name,
                    email:email,
                    subject:subject,
                    phone:phone,
                    message:message,          
                  })
                  
                  .then(()=>{
                      console.log(msg);
                   setMsg('تم ارسال الرسالة بنجاح');
                  }
                  )

                  setName('')
                  setEmail('')
                  setSubject('')
                  setPhone('')
                  setMessage('')

                

            }
            catch(error){
                console.log(error);
                alert('لم يتم ارسال الرسالة بسبب عطل ما , حاول مرة اخرى')
            }
            
        }

        sendData();

       
    }

    
        return (
            <section id="contact" className="contact-area ptb-100 bg-f9f9f9">
                <div className="container">
                    <div className="section-title">
                        <h2>اتصل بنا</h2>
                        {/* <p>Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.</p> */}
                    </div>

                    <div className="row align-items-center">
                        <div className="col-lg-8 col-md-12">
                            <form id="contactForm" onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="col-lg-6 col-md-6">
                                        <div className="form-group">
                                            <label>الاسم</label>
                                            <input type="text" className="form-control" required={true}  value ={name} onChange={e=>setName(e.target.value)}/>
                                        </div>
                                    </div>

                                    <div className="col-lg-6 col-md-6">
                                        <div className="form-group">
                                            <label>البريد الإلكتروني</label>
                                            <input type="email" className="form-control" required={true} value ={email} onChange={e=>setEmail(e.target.value)} />
                                        </div>
                                    </div>

                                    <div className="col-lg-6 col-md-6">
                                        <div className="form-group">
                                            <label>الموضوع</label>
                                            <input type="text" className="form-control" required={true} value ={subject} onChange={e=>setSubject(e.target.value)} />
                                        </div>
                                    </div>

                                    <div className="col-lg-6 col-md-6">
                                        <div className="form-group">
                                            <label>رقم الهاتف</label>
                                            <input type="text" className="form-control" required={true} value ={phone} onChange={e=>setPhone(e.target.value)} />
                                        </div>
                                    </div>

                                    <div className="col-lg-12 col-md-12">
                                        <div className="form-group">
                                            <label>الرسالة</label>
                                            <textarea className="form-control" cols="30" rows="4" required={true}  value ={message} onChange={e=>setMessage(e.target.value)}/>
                                        </div>
                                    </div>
                                    <div className="success-msg alert alert-success alert-dismissible fade show">{msg} </div>

                                    <div className="col-lg-12 col-md-12">
                                        <button type="submit" className="btn btn-primary">إرسال الرسالة</button>
                                    </div>
                                </div>
                            </form>
                        </div>

                        <div className="col-lg-4 col-md-12">
                            <div className="contact-info-box">
                                <ul>
                                    <li>
                                        <i className="fas fa-map-marker-alt"></i>
                                        <span>عنوان المكتب:</span>

                                        القدس - بيت حنينا - شارع طه حسين
                                    </li>

                                    <li>
                                        <i className="fas fa-envelope"></i>
                                        <span>بريدنا الالكتروني:</span>
                                        
                                        <a href="mailto:ali.behar.cpa @gmail.com">ali.behar.cpa @gmail.com</a>
                                    </li>

                                    <li>
                                        <i className="fas fa-phone"></i>
                                        <span>رقم هاتف المكتب:</span>
                                        
                                        <a href="tel:02-547-6380">02-547-6380</a>
                                    </li>

                                    {/* <li>
                                        <i className="fas fa-globe"></i>
                                        <span>Website:</span>
                                        
                                        <a href="#">www.ganial.com</a>
                                    </li> */}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

               
            </section>
        );
    
}

export default Contact;
