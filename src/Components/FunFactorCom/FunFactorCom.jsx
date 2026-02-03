import React from "react";
import './FunFactorCom.css';
import Counter from './Counter.jsx';

const FunFactorCom = () => {
    return(
        <div className="FunFactor">
            <div className="container">
                <div className="row">
                    <div className="col-lg-3 col-md-3 col-sm-6 col-6">
                        <div className="funfactor-content">
                            <div className="funfactor-content-left1 text-center">
                                <i className="fa fa-users"></i>
                                <h2><Counter target={25} /></h2>
                                <p>Teacher</p>
                            </div> 
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-3 col-sm-6 col-6">
                        <div className="funfactor-content">
                            <div className="funfactor-content-left1 text-center">
                                <i className="fa fa-bank"></i>
                                <h2><Counter target={45} /></h2>
                                <p>Campus</p>
                            </div> 
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-3 col-sm-6 col-6">
                        <div className="funfactor-content">
                            <div className="funfactor-content-left1 text-center">
                                <i className="fa fa-user"></i>
                                <h2><Counter target={55} /></h2>
                                <p>Students</p>
                            </div> 
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-3 col-sm-6 col-6">
                        <div className="funfactor-content">
                            <div className="funfactor-content-left1 text-center">
                                <i className="fa fa-clock-o"></i>
                                <h2><Counter target={250} /></h2>
                                <p>Teaching Hours</p>
                            </div> 
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FunFactorCom;