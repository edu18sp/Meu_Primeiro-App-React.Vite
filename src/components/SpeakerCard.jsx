import React, { useState } from "react";

const SpeakerCard = ({ name, title, imageUrl, bio }) => {
  const [isBioVisible, setIsBioVisible] = useState(false);

  const handleToggleBio = (e) => {
    e.preventDefault();
    setIsBioVisible(!isBioVisible);
  };

  return (
    <div className="speaker-card  ">
      <div className="speaker-image-container">
        <img
          src={imageUrl}
          alt={`Foto de ${name}`}
          className="speaker-image"
        />
      </div>
      <div className="speaker-info">
        <h3>{name}</h3>
        <p>{title}</p>
        <button
          onClick={handleToggleBio}
          className="cta-btn"
        >
          {isBioVisible ? "Ocultar detalhes" : "Saiba mais"}
        </button>
        {isBioVisible && (
          <div className="speaker-bio">
            <p>{bio}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpeakerCard;