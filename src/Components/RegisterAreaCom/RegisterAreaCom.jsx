import React from "react";
import './RegisterAreaCom.css';

const RegisterAreaCom = () => {
    return (
        <div className="RegisterArea">
            <div className="container">
                <div className="row">
                    <div className="col-12 col-md-7">
                        <div className="register-content">
                            <div className="register-text">
                                <h4>GET 100s OF ONLINE <span>COURSES FOR FREE</span></h4>
                                <h1>REGISTER NOW</h1>
                            </div>
                            <div className="register-countdown">
                                <div data-countdown="2020/07/01" className="timer-grid">
                                    <div className="cdown days"><span className="counting">0</span>days</div>
                                </div>
                                <div data-countdown="2020/07/01" className="timer-grid">
                                    <div className="cdown hours"><span className="counting">0</span>hrs</div>
                                </div>
                                <div data-countdown="2020/07/01" className="timer-grid">
                                    <div className="cdown minutes"><span className="counting">00</span>mins</div>
                                </div>
                                <div data-countdown="2020/07/01" className="timer-grid">
                                    <div className="cdown seconds"><span className="counting">00</span>secs</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-5 d-flex justify-content-center justify-content-md-end">
                        <div className="register-account">
                            <div className="register-account-top d-flex align-items-center"><i className="fa fa-lock"></i><h4>Create Your Free Account Now !</h4></div>
                            <div className="register-account-bottom">
                                <form action="#" method="post" className="d-flex flex-column register-form">
                                    <input type="text" placeholder="Your Name *" name="name"></input>
                                    <input type="email" placeholder="Email*" name="email"></input>
                                    <input type="text" placeholder="Phone *" name="phone"></input>
                                    <button type="submit" className="button-register">Get it now</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegisterAreaCom;