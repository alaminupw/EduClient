import React from "react";
import './MessageSectionCom.css'

const MessageSectionCom = () => {
    return (
        <div className="MessageSection">
            <div className="container">
                <div className="row">
                    <div className="col-12 col-md-3 col-sm-12 message-content">
                        <div className="message-content-left">
                            <p>You want to know more infomation? send us a mail!</p>
                        </div>
                    </div>
                    <div className="col-12 col-md-3 col-sm-12">
                        <div className="message-content-middle">
                            <form className="subregister-form">
                                <input type="text" id="subjectname" name="name" placeholder="Subject*"></input>
                                <input type="text" id="yourname" name="name" placeholder="Yourname*"></input>
                                <input type="email" id="youremail" name="email" placeholder="Your Email*"></input>
                            </form>
                        </div>
                    </div>
                    <div className="col-12 col-md-6 col-sm-12">
                        <div className="message-content-right">
                            <textarea name="message" placeholder="Your Message"></textarea>
                            <button className="message-button">Send</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MessageSectionCom;
