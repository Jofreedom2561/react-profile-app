import aboutImage from "../assets/about.jpg"

function About() {
    return (
        <section className="about">
            <div className="about-left">
                <h2>ABOUT ME</h2>
            </div>

            <div className="about-right">
                <p>
                    ผมเป็นนักพัฒนาเว็บไซต์ที่มีความหลงใหลในการสร้าง
                    แอปพลิเคชันที่ทันสมัย ใช้งานง่าย และมีประสิทธิภาพสูง
                    มีความสนใจด้าน Frontend Development โดยเฉพาะ React
                    และการออกแบบ UI ที่ดูสะอาดตาและเป็นมืออาชีพ
                </p>

                <p>
                    ผมชอบเรียนรู้เทคโนโลยีใหม่ ๆ และพัฒนาทักษะของตัวเองอยู่เสมอ
                    พร้อมทำงานเป็นทีมและรับผิดชอบงานที่ได้รับมอบหมายอย่างเต็มที่
                </p>

                <button className="about-btn">DOWNLOAD RESUME</button>
                <div className="about-image">
                    <img src={aboutImage} alt="About" />
                </div>
            </div>
        </section>
    )
}

export default About