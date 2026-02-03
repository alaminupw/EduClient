import React from "react";
import TopNavbarCom from "../Components/TopNavbarCom/TopNavbarCom";
import ManubarCom from "../Components/ManubarCom/ManubarCom";
import SliderMainCom from "../Components/SliderMainCom/SliderMainCom";
import ActivityAreaCom from "../Components/ActivityAreaCom/ActivityAreaCom";
import JoinOurTeamCom from "../Components/JoinOurTeamCom/JoinOurTeamCom";
import OurClassesCom from "../Components/OurClassesCom/OurClassesCom";
import RegisterAreaCom from "../Components/RegisterAreaCom/RegisterAreaCom";
import OurServicesCom from "../Components/OurServicesCom/OurServicesCom";
import FunFactorCom from "../Components/FunFactorCom/FunFactorCom";
import OurTeachersCom from "../Components/OurTeachersCom/OurTeachersCom";
import OurGalleryCom from "../Components/OurGalleryCom/OurGalleryCom";
import OurBlogCom from "../Components/OurBlogCom/OurBlogCom";
import MessageSectionCom from "../Components/MessageSectionCom/MessageSectionCom";
import FooterSectionCom from "../Components/FooterSectionCom/FooterSectionCom";



const HomePage = () => {
    return (
        <div>
            <TopNavbarCom/>
            <ManubarCom/>
            <SliderMainCom/>
            <ActivityAreaCom/>
            <JoinOurTeamCom/>
            <OurClassesCom/>
            <RegisterAreaCom/>
            <OurServicesCom/>
            <FunFactorCom/>
            <OurTeachersCom/>
            <OurGalleryCom/>
            <OurBlogCom/>
            <MessageSectionCom/>
            <FooterSectionCom/>
        </div>
    );
};

export default HomePage;