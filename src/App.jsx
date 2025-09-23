import React, { useEffect, useState } from "react";
import "./App.css";
import SpeakerCard from "./components/SpeakerCard";
import imglogo from "./assets/logo.png";

function App() {
  const [timeLeft, setTimeLeft] = useState({
    dias: "00",
    horas: "00",
    minutos: "00",
    segundos: "00",
  });

  useEffect(() => {
    const agora = new Date().getTime();
    const quarentaDias = 40 * 24 * 60 * 60 * 1000;
    const dataAlvo = agora + quarentaDias;

    const timer = setInterval(() => {
      const agoraAtual = new Date().getTime();
      const diferenca = dataAlvo - agoraAtual;

      if (diferenca <= 0) {
        clearInterval(timer);
        setTimeLeft({ dias: "00", horas: "00", minutos: "00", segundos: "00" });
        return;
      }

      setTimeLeft({
        dias: String(Math.floor(diferenca / (1000 * 60 * 60 * 24))).padStart(2, "0"),
        horas: String(Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, "0"),
        minutos: String(Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0"),
        segundos: String(Math.floor((diferenca % (1000 * 60)) / 1000)).padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <header>
        <nav className="navbar">
          <div className="navbar-container">
            <a className="navbar-logo" href="#">
              <img src={imglogo} alt="Logo" />
            </a>
            <div className="navbar-links">
              <a href="#programacao">Programação</a>
              <a href="#palestrantes">Palestrantes</a>
              <a href="#inscricao">Inscrição</a>
            </div>
          </div>
        </nav>
      </header>

      {/* Botões âncoras fixos */}
      <div className="anchor-buttons">
        <a href="#programacao">📅</a>
        <a href="#palestrantes">🎤</a>
        <a href="#inscricao">📝</a>
      </div>

      <section id="hero" className="hero-section">
        <div className="hero-content">
          <h1>
            Conecte-se com os maiores inovadores da tecnologia e transforme o futuro!
          </h1>
          <p>
            Inovação, tecnologia e networking em um só lugar. Não fique de fora!
          </p>

          <div className="countdown">
            <div>
              <span>{timeLeft.dias}</span>
              <small>Dias</small>
            </div>
            <div>
              <span>{timeLeft.horas}</span>
              <small>Horas</small>
            </div>
            <div>
              <span>{timeLeft.minutos}</span>
              <small>Minutos</small>
            </div>
            <div>
              <span>{timeLeft.segundos}</span>
              <small>Segundos</small>
            </div>
          </div>

          <a href="#inscricao" className="cta-btn">
            Garanta sua Vaga!
          </a>
        </div>
      </section>

      <section id="programacao" className="section">
        <div className="container">
          <h2 className="section-title">Programação</h2>
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Horário</th>
                <th>Palestra</th>
                <th>Palestrante</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>09:00</td>
                <td>Abertura e Boas-vindas</td>
                <td>Ada Lovelace</td>
              </tr>
              <tr>
                <td>10:00</td>
                <td>Tecnologias do Futuro</td>
                <td>Alan Turing</td>
              </tr>
              <tr>
                <td>11:30</td>
                <td>Empreendedorismo Digital</td>
                <td>Grace Hopper</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="palestrantes" className="palestrantes-section">
        <h2 className="section-title">Nossos Palestrantes</h2>
        <div className="speakers-grid">
          <SpeakerCard
            name="Ada Lovelace"
            title="Considerada a primeira programadora da história, pioneira em algoritmos para máquinas."
            imageUrl="https://cloudfront-us-east-1.images.arcpublishing.com/estadao/PXWMY4QF25OMBIFNTVPBAQN2CM.jpg"
            bio="Ada Lovelace é uma figura central na história da computação. Ela escreveu o primeiro algoritmo destinado a ser processado por uma máquina."
          />
          <SpeakerCard
            name="Alan Turing"
            title="Matemático e cientista da computação, pai da inteligência artificial moderna."
            imageUrl="https://upload.wikimedia.org/wikipedia/commons/f/f8/Alan_Turing_%281951%29.jpg"
            bio="Alan Turing é reconhecido como o pai da computação. Durante a Segunda Guerra, ele liderou o esforço para decifrar os códigos da máquina Enigma."
          />
          <SpeakerCard
            name="Grace Hopper"
            title="Pioneira em linguagens de programação, criadora do primeiro compilador."
            imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcD65ghjLYMktUO0luSVItJJnu_5i88hpd0w&s"
            bio="Grace Hopper foi uma almirante e cientista da computação americana. Ela foi uma das primeiras a desenvolver linguagens de programação amigáveis."
          />
        </div>
      </section>

      <section id="inscricao" className="section">
        <div className="container">
          <h2 className="section-title text-center">Garanta sua Vaga!</h2>
          <form className="form">
            <div className="form-group">
              <input type="text" placeholder="Nome Completo" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="E-mail" required />
            </div>
            <div className="form-group checkbox">
              <input type="checkbox" id="termos" required />
              <label htmlFor="termos">Concordo com os termos</label>
            </div>
            <button type="submit" className="form-btn">
              Enviar
            </button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Evento Incrível. Todos os direitos reservados.</p>
          <p>
            <a href="#">Política de Privacidade</a> | <a href="#">Termos de Uso</a>
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;

