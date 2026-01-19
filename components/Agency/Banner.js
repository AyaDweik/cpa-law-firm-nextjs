import React, { Component } from 'react';
import Link from 'next/link';
import ModalVideo from 'react-modal-video';

class Banner extends Component {

    state = {
        isOpen: false
    };

    openModal = () => {
        this.setState({isOpen: true})
    };
    
    render() {
        return (
            <>
                                {/* <link rel="preload" href="DINArabic-Thin.woff2" as="font" type="font/woff2" crossorigin></link> */}

                <div id="home" className="main-banner">
                    <div className="d-table">
                        <div className="d-table-cell">
                            <div className="container">
                                <div className="main-banner-content">
                                    <h1 >هنا للاهتمام بجميع معاملاتك.</h1>
                                    <p>نتمتع  بالخبرة والقدرة على تقديم مجموعة كاملة من الخدمات المحاسبية عالية الجودة. يقوم محاسبونا  بكل شيء من مسك الدفاتر والسجلات والأنظمة المحاسبية إلى إعداد حسابات الإدارة الدورية والسنوية والتقارير المالية للأغراض المختلفة .</p>
                                    
                                    <div className="btn-box">
                                        <Link href="#contact">
                                            <a className="btn btn-primary first "> خدماتنا </a>
                                        </Link>
                                        <Link href="#features">
                                            <a className="btn btn-primary first two"> تواصل معنا </a>
                                        </Link>

                                        {/* <div 
                                            className="popup-youtube video-btn"
                                            onClick={e => {e.preventDefault(); this.openModal()}}
                                        >
                                            <i className="fab fa-google-play"></i> 
                                          شاهد الفيديو
                                        </div> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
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

export default Banner;
