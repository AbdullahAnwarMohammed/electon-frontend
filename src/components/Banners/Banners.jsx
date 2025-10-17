import "./Banners.css";
import image1 from '../../assets/Banners/home-banner-1.jpg';
import image2 from '../../assets/Banners/home-banner-2.jpg';
import image3 from '../../assets/Banners/home-banner-3.jpg';
const Banners = () => {
    return (
        <section className='section-banners'>
            <div className="container-fluid">
                <div className="app-banners">
                    <div className="item">
                        <div className="content">
                            <h4 className='discount'>60% Off</h4>
                            <h2>
                                Wireless Device
                            </h2>
                            <button className='btn btn-warning btn-lg text-white'>Shop now</button>
                        </div>
                        <img src={image1} alt="" />
                    </div>
                    <div className="item">
                        <div className="content">
                            <h4 className='discount'>60% Off</h4>
                            <h2>
                                A Music Player
                            </h2>
                            <button className='btn btn-warning btn-lg text-white'>Shop now</button>
                        </div>
                        <img src={image2} alt="" />
                    </div>
                    <div className="item">
                        <div className="content">
                            <h4 className='discount'>60% Off</h4>

                            <h2>
                                Android Watch T6
                            </h2>
                            <button className='btn btn-warning btn-lg text-white'>Shop now</button>
                        </div>
                        <img src={image3} alt="" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Banners