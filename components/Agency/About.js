import React, { Component } from 'react';

class About extends Component {
    render() {
        return (
            <section id="about" className="about-area ptb-100">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-12">
                            <div className="about-image">
                                <img src='/images/about-img1.jpg' alt="image" />
                            </div>
                        </div>

                        <div className="col-lg-6 col-md-12">
                            <div className="about-content pl-15">
                                <h2>ما يميزنا عن غيرنا</h2>
                                <p> نقدم التزامًا صادقًا بأخذ زمام المبادرة لعملائنا ، ويتجلى ذلك في الدعم والمشورة التجارية والقيمة الفعالة مقابل المال.</p>

                                <div className="row">
                                    <div className="col-lg-6 col-md-6">
                                        <div className="single-inner-content">
                                            <div className="title">
                                                <div className="icon">
                                                    <i className="fas fa-desktop"></i>
                                                </div>

                                                <h3> سرعة بالخدمة</h3>
                                            </div>
                                            
                                            <p> &#8226; سيتم التعامل مع استفسارات العملاء والمكالمات الهاتفية على الفور.
                                            </p>
                                            <p>&#8226; عند تقديم المشورة ، نهدف دائمًا إلى الجمع بين المعايير التقنية العالية والواقعية التجارية.</p>

                                        </div>
                                    </div>

                                    <div className="col-lg-6 col-md-6">
                                        <div className="single-inner-content">
                                            <div className="title">
                                                <div className="icon">
                                                <i class="fas fa-handshake"></i>
                                                    
                                                </div>

                                                <h3> التزامنا برعاية العملاء</h3>
                                                </div>

                                                <p>&#8226;  في الاتصالات المكتوبة ، نهدف إلى تجنب المصطلحات الفنية والمشورة غير الملزمة.
                                                </p>
                                              
                                               
                                                <p>&#8226; لمواكبة أنشطة العميل ، نقدم تسهيلات الاجتماعات المنتظمة المخطط لها مسبقًا مع الشريك.
                                                </p>
                                            

                                            
                                        </div>
                                    </div>

                                    <div className="col-lg-6 col-md-6">
                                        <div className="single-inner-content">
                                            <div className="title">
                                                <div className="icon">
                                                <i class="fas fa-calculator"></i>
                                                </div>

                                               
                                                <h3>قضاء ومحاسبة معا</h3>

                                            </div>
                                            
                                            <p>&#8226; يتخصص مكتبنا بأنه مكتب محاسبة ومحاماة في نفس الوقت , فلديك سلة خدمات في نفس المكان.
                                            </p>

                                        </div>
                                    </div>

                                    <div className="col-lg-6 col-md-6">
                                        <div className="single-inner-content">
                                            <div className="title">
                                                <div className="icon">
                                                    <i className="fas fa-headset"></i>
                                                </div>

                                                <h3> خبرة 20 عام</h3>
                                            </div>

                                            <p> &#8226; نفتخر بالعلاقات والخدمات التي طورناها على مدار أكثر من 20 عامًا من الخدمة في البلاد. لقد قمنا ببناء علاقات دعم متبادل قوية مع المنظمات المالية والتنموية الرائدة في العالم ، وغرفة التجارة الدولية  والعديد من المنظمات الأخرى.</p>
                                        </div>
                                    </div>
                                </div>

                                {/* <a href="#" className="btn btn-primary">Read More</a> */}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="circle">
                    <img src='/images/circle.png' alt="cricle" />
                </div>
            </section>
        );
    }
}

export default About;
