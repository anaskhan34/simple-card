const Card = ({ userData }) => {
  const { name, tittle, body } = userData;

  return (
    <div className="card">
      <div className="card-image">
        <img src="/src/assets/personal.jpeg" alt="profile" />
      </div>

      <h2 className="card-name">{name}</h2>
      <p className="card-role">{tittle}</p>

      <p className="card-desc">{body}</p>

      <div className="card-socials">
        <a href="#">
          <i className="fab fa-facebook-f"></i>
        </a>
        <a href="#">
          <i className="fab fa-instagram"></i>
        </a>
        <a href="https://www.linkedin.com/in/anas-khan-052216372/">
          <i className="fab fa-linkedin-in"></i>
        </a>
        <a href="#">
          <i className="fab fa-github"></i>
        </a>
      </div>

      <button className="card-btn">Connect</button>
    </div>
  );
};

export default Card;
