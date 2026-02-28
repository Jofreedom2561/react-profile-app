function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JAVASCRIPT",
    "FLUTTER",
    "DART",
    "IoT",
    "REACT",
    "DATABASE"
  ]

  return (
    <section className="cap-section" id="skills">
      <div className="cap-container">

        <div className="cap-left">
          <h2>MY CAPABILITIES</h2>
        </div>

        <div className="cap-right">
          <p>
            ผมมองหาโอกาสในการเพิ่มทักษะใหม่ๆ อยู่เสมอ ทั้งการพัฒนาฟรอนท์เอนด์ แบล็กเอนต์ การ ออกแบบ UX/UI ฐานข้อมูล 
          </p>

          <div className="cap-skills">
            {skills.map((skill, index) => (
              <span key={index} className="cap-pill">
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default Skills