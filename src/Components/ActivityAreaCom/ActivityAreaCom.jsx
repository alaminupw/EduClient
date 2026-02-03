import React from "react";
import './ActivityAreaCom.css';
import 'font-awesome/css/font-awesome.min.css';

const ActivityAreaCom =() => {
    return (
        <div className="activity-area">
            <div className="container">
                <div className="row">
                    <div className="col-6 col-md-3 d-flex justify-content-center align-items-center">
                        <div className="activity-item">
                            <div className="activity-icon d-flex justify-content-center align-items-center">
                                <i className="fa fa-gamepad"></i>
                            </div>
                            <div className="activity-content">
                                <h4>Funny Games</h4>
                                <p>Fusce pretium, est at aliquam semper, leo <br></br>ante 
                                facilisis risus in feugiat ipsum augue <br></br>pellent esque metu.</p>
                            </div>
                        </div>
                    </div>
                    {/* 2nd start*/}
                    <div className="col-6 col-md-3 d-flex justify-content-center align-items-center">
                        <div className="activity-item">
                            <div className="activity-icon-toys d-flex justify-content-center align-items-center">
                                <i className="fa fa-fort-awesome"></i>
                            </div>
                            <div className="activity-content">
                                <h3>Toys</h3>
                                <p>Fusce pretium, est at aliquam semper, leo <br></br>ante 
                                facilisis risus in feugiat ipsum augue <br></br>pellent esque metu.</p>
                            </div>
                        </div>
                    </div>
                    {/* 3rd start*/}
                    <div className="col-6 col-md-3 d-flex justify-content-center align-items-center">
                        <div className="activity-item">
                            <div className="activity-icon-act d-flex justify-content-center align-items-center">
                                <i className="fa fa-futbol-o"></i>
                            </div>
                            <div className="activity-content">
                                <h2>Activities</h2>
                                <p>Fusce pretium, est at aliquam semper, leo <br></br>ante 
                                facilisis risus in feugiat ipsum augue <br></br>pellent esque metu.</p>
                            </div>
                        </div>
                    </div>
                    {/* 4th start*/}
                    <div className="col-6 col-md-3 d-flex justify-content-center align-items-center">
                        <div className="activity-item">
                            <div className="activity-icon-edu d-flex justify-content-center align-items-center">
                                <i className="fa fa-pencil"></i>
                            </div>
                            <div className="activity-content">
                                <h1>Education</h1>
                                <p>Fusce pretium, est at aliquam semper, leo <br></br>ante 
                                facilisis risus in feugiat ipsum augue <br></br>pellent esque metu.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ActivityAreaCom;