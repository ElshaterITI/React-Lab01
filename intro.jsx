import img from "./download.jpg";
export function Intro({ children }) {
    return (
        <section className="intro-section">
            <div className="img-container">
                <img className="personal-img" src={img} alt="Elshater Hassan" />
            </div>
            <h2 className="my-name">Elshater Hassan</h2>
            <h3 className="my-position">Full-Stack Python Developer</h3>
            <div className="email-phone-container">
                <p className="email">📧 elshaterhassan44@gmail.com</p>
                <p className="phone">📞 +20 120 833 3755</p>
            </div>
        </section>
    );
}
