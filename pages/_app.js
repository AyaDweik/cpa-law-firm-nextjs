import '../public/css/bootstrap.min.css';
import '../public/css/animate.min.css';
import '../public/css/fontawesome.min.css';
import '../node_modules/react-modal-video/css/modal-video.min.css'
import 'react-accessible-accordion/dist/fancy-example.css';
import 'react-image-lightbox/style.css';
import "react-sweet-progress/lib/style.css";
import '../public/css/style.css';
import '../public/css/rtl.css';
import '../public/css/responsive.css';

import { Preloader, Placeholder } from 'react-preloading-screen';
import App from 'next/app';
import Head from 'next/head';
import Loader from '../components/Layouts/Loader';
import GoTop from '../components/Layouts/GoTop';

export default class MyApp extends App {
    render () {
        const { Component, pageProps } = this.props

        return (
            <>
                <Head>
                    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no"/>
                     <meta name="description" content="مكتب محاسبة و محاماة في القدس، تقديم  استشارات التخطيط الضريبي. تقديم المشورة بشأن التخطيط للرسوم العقارية.مساعدة المديرين التنفيذيين في التخطيط الضريبي الشخصي. تقديم المشورة بشأن قوانين الضرائب الحالية ونتائجها على أعمال العملاء.

"/>
                        {/* <meta name="keywords" content="محاسب
CPA
إمساك الدفاتر
Quickbooks العاملين لحسابهم الخاص
إحدس Quickbooks
CPA بالقرب مني
محاسبين بالقرب مني
المحاسبة الجنائية
waveapps
دفتر الأستاذ العام
المحاسبة على أساس الاستحقاق
كشوف رواتب Quickbooks
محاسبة مالية
محاسب ضرائب
حساب التكلفة
المحاسبة الإدارية
محاسب ضرائب بالقرب مني
شركات المحاسبة
رديت المحاسبة
خدمات المحاسبة
خدمات مسك الدفاتر
محاسبين قانونيين
حسابي الضريبي
IFRS 16
Quickbooks Enterprise
المحاسبة الأساسية
حساب رأس المال
iasb
Quickbooks 2019
المعيار الدولي للتقارير المالية 15
محاسبة الأعمال الصغيرة
Quickbooks Proadvisor
شركة CPA
محاسبة التسوية
عقد إيجار رأسمالي
محاسب Quickbooks
شركات المحاسبة القريبة مني
محاسبة الصندوق
الربح المحاسبي
حساب كونترا
كويك بوك برو
مستشار ضرائب بالقرب مني
محاسبة عامة
محاسبة cpa"> </meta> */}
                        <meta name="author" content="علي بهار  Ali Behar"></meta>
                    <title>مكتب محاسبة و محاماة - علي بهار </title>

                     
                </Head>

                <Preloader>
                    <Component {...pageProps} />
                    
                    <GoTop scrollStepInPx="50" delayInMs="16.66" />

                    <Placeholder>
                        <Loader />
                    </Placeholder>
                </Preloader>
            </>
        );
    }
}