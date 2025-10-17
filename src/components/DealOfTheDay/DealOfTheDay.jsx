import React from 'react'
import "./DealOfTheDay.css";
const DealOfTheDay = () => {
    return (
        <div className='section-deal-of-theday'>
            <div className="container">
                <div className="item">
                    <div className="content">
                        <header>
                            <h4>Every day shopping</h4>
                            <h1>Deal of the days</h1>
                        </header>
                        <div className="circles">
                            <div className="circle">
                                <h4>2</h4>
                                <h4>Day</h4>
                            </div>
                            <div className="circle">
                                <h4>10</h4>
                                <h4>Hour</h4>
                            </div>
                            <div className="circle">
                                <h4>39</h4>
                                <h4>Min</h4>
                            </div>
                            <div className="circle">
                                <h4>16</h4>
                                <h4>Sec</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DealOfTheDay