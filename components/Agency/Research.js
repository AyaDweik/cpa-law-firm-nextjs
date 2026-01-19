import React, { Component } from 'react';

class Research extends Component {
    render() {
        return (
            <section className="ux-research-process ptb-100">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-12">
                            <div className="research-process-image">
                                <img src='/images/ux-women.jpg' alt="image" />
                            </div>
                        </div>

                        <div className="col-lg-6 col-md-12">
                            <div className="research-process-content pl-15">
                                <h2>قيمنا الأساسية</h2>

                                <div className="single-process">
                                    <span>1</span>
                                    <h3>القيادة</h3>
                                    <p>يتحمل كل منا المسؤولية الشخصية ، ولدينا اتجاه واضح ، ونقود التغيير ونتقبله. نريد من الناس والعملاء أن يفخروا بكونهم مرتبطين بنا: نحن نسعى بلا كلل إلى التحسينات والتغيير الديناميكي. نقوم بتوليد الأفكار ومشاركتها عن طيب خاطر.
                                    </p>
                                </div>

                                <div className="single-process">
                                    <span>2</span>
                                    <h3> العمل الجماعي</h3>
                                    <p>نتعاون مع الزملاء لإنتاج عمل بأفضل جودة للعملاء. نحن نتسم بالاستجابة والفعالية والحيوية والمرونة والتركيز على العلاقات. نشارك معرفتنا علانية مع بعضنا البعض.

                                    </p>
                                </div>

                                <div className="single-process">
                                    <span>3</span>
                                    <h3>مدفوعين بالعميل</h3>
                                    <p>نستمع إلى احتياجات عملائنا ونستجيب بالطاقة والشغف والسرعة وخفة الحركة. نستخدم مهاراتنا وخبراتنا لتقديم الخدمات التي يحتاجها عملاؤنا.
                                    </p>
                                </div>

                                <div className="single-process">
                                    <span>4</span>
                                    <h3>الاحترام المتبادل والثقة والانفتاح</h3>
                                    <p>نحن ملتزمون بخلق بيئة شاملة. نحترم - ونبني - على اختلافاتنا ، ونهتم ببعضنا البعض. نقدر تنوع الفكر ، ونثق ببعضنا البعض ، ونرى قيمة في مشاركة ما نعرفه.
                                    </p>
                                </div>

                                <div className="single-process">
                                    <span>5</span>
                                    <h3>النزاهة</h3>
                                    <p>نحن نلهم الثقة كمحترفين. نلتزم بوعودنا.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        );
    }
}

export default Research;
