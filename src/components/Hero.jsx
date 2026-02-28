import { FaLinkedinIn, FaGithub } from "react-icons/fa"
import profile from "../assets/profile.jpg"
function Hero() {
    return (
        <div className="section" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>

            <div style={{ width: "50%" }}>
                <h1 style={{
                    fontFamily: "Bebas Neue",
                    fontSize: "70px",
                    lineHeight: "75px"
                }}>
                HI, I AM <br />HOMMUTITHEP C.
                </h1>

                <p style={{ margin: "20px 0", opacity: 0.8 }}>
                    นักพัฒนาเว็บไซต์ฝั่งฟรอนท์เอนด์จากประเทศไทย <br />
                    ที่มีความหลงใหลในการสร้าง เว็บไซต์ที่เข้าถึงได้และเป็นมิตรกับผู้ใช้
                </p>

                <button className="btn btn-primary">CONTACT ME</button>

                <div style={{ display: "flex", marginTop: "20px" }}>
                    <div className="icon-circle"><FaLinkedinIn /></div>
                    <div className="icon-circle"><FaGithub /></div>
                </div>
            </div>

            <img
                src={profile}
                style={{
                    width: "350px",        // ขนาดเท่าเดิม
                    borderRadius: "20px"
                }}
                alt="profile"
            />
        </div>
    )
}

export default Hero