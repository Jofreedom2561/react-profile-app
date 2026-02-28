import { FaGithub, FaLinkedinIn } from "react-icons/fa"

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-copy">
          © {new Date().getFullYear()} Created by SAU-Dev-Team
        </p>

      </div>
    </footer>
  )
}

export default Footer