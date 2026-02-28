function Experience() {
  const experiences = [
    {
      title: "Freelance Developer",
      year: "Nov 2023 — Present",
      desc: "พัฒนาและปรับปรุงส่วนติดต่อผู้ใช้สำหรับเว็บแอปพลิเคชันโดยใช้ React.js ทำงานร่วมกับทีม ออกแบบ UX/UI เพื่อสร้างประสบการณ์ผู้ใช้ที่ดี ปรับปรุงประสิทธิภาพเว็บไซต์ และดูแลคอมโพเนนต์ภายในองค์กร"
    },
    {
      title: "Front-End Intern",
      year: "Sep 2023 — Nov 2023",
      desc: "พัฒนาเว็บไซต์ด้วย HTML, CSS และ JavaScript ปรับปรุงมาตรฐาน WCAG และทำงานร่วมกับทีม Backend เพื่อเชื่อมต่อ API"
    }
  ]

  return (
    <section id="experience" className="exp-section">
      <div className="exp-container">

        <div className="exp-left">
          <h2>MY EXPERIENCE</h2>
        </div>

        <div className="exp-right">
          {experiences.map((item, index) => (
            <div key={index} className="exp-item">
              
              <div className="exp-header">
                <h3>{item.title}</h3>
                <span>{item.year}</span>
              </div>

              <p>{item.desc}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Experience