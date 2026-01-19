import React, { Component } from 'react';
import ModalVideo from 'react-modal-video';

class Cta extends Component {

    state = {
        isOpen: false
    };

    openModal = () => {
        this.setState({isOpen: true})
    };


    render() {
        return (
            <>
                <section className="cta-area ptb-100 jarallax pb-0">
                    <div className="container">
                        <div className="cta-content">
                            <h2>نسعى لرفع جودة العمل باستمرار</h2>
{/*                            
                            <div
                                className="popup-youtube video-btn"
                                onClick={e => {e.preventDefault(); this.openModal()}}
                            >
                                <i className="fas fa-play"></i>
                            </div> */}
                        </div>

                        <div className="cta-inner-content">
                            <div className="row justify-content-center">
                                <div className="col-lg-4 col-md-6">
                                    <div className="single-cta-box">
                                        <i className="fas fa-layer-group"></i>
                                        <h3>نهجنا
                                        </h3>
<p>إن مفتاح نهج جميع أعضائنا هو بناء علاقة وثيقة مع العملاء حتى نتمكن من تقديم المشورة الصحيحة في الوقت المناسب - مساعدتهم على البدء ، ومساعدتهم على النمو ، واستكشاف الأخطاء وإصلاحها لهم في الأوقات الصعبة. </p>                                    </div>
                                </div>

                                <div className="col-lg-4 col-md-6">
                                    <div className="single-cta-box">
                                    <i className="fas fa-headset"></i>
                                        <h3> استشارات B2C  
                                        </h3>
                                        <p className="pp">
                                        نحن نقدم خدمات استشارية واسعة لمؤسسات B2C في جميع القطاعات ، بما في ذلك الاتصالات والخدمات المالية والرعاية الصحية وتجارة التجزئة.
                                        </p>
                                     <br></br>
                                    </div>
                                </div>

                                <div className="col-lg-4 col-md-6">
                                    <div className="single-cta-box">
                                        <i className="fas fa-briefcase"></i>
                                        <h3>مهنية عالية </h3>
                                        <p className="ppp">يستطيع جميع الأعضاء تقديم خدمة شخصية تركز على فهم شامل لاحتياجاتك المحاسبية الخاصة.</p>
                                   <br></br>
                                   <br></br>
                                   
                                        </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <ModalVideo 
                    channel='youtube' 
                    isOpen={this.state.isOpen} 
                    videoId='szuchBiLrEM' 
                    onClose={() => this.setState({isOpen: false})} 
                />
            </>
        );
    }
}

export default Cta;
