import Dropdown from "../components/Dropdown";
import "../styles/pages/_aPropos.scss";

function APropos() {
  return (
    <div className="aPropos page">
      <section className="home-hero"></section>
      <div className="drop-container">
        <Dropdown
          question="Fiabilité"
          answer="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse dapibus, felis eu tristique semper, ante est scelerisque dui, sit amet faucibus odio ligula quis velit. Curabitur vulputate enim sed massa pretium vulputate. Donec volutpat sed massa et pharetra. In posuere orci nulla, id vestibulum augue porttitor eu. Aliquam ut rhoncus ex. Nunc eget imperdiet nunc, convallis viverra felis. Aliquam sit amet feugiat lorem."
        />
        <Dropdown
          question="Respect"
          answer="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse dapibus, felis eu tristique semper, ante est scelerisque dui, sit amet faucibus odio ligula quis velit. Curabitur vulputate enim sed massa pretium vulputate. Donec volutpat sed massa et pharetra. In posuere orci nulla, id vestibulum augue porttitor eu. Aliquam ut rhoncus ex. Nunc eget imperdiet nunc, convallis viverra felis. Aliquam sit amet feugiat lorem."
        />
        <Dropdown
          question="service"
          answer="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse dapibus, felis eu tristique semper, ante est scelerisque dui, sit amet faucibus odio ligula quis velit. Curabitur vulputate enim sed massa pretium vulputate. Donec volutpat sed massa et pharetra. In posuere orci nulla, id vestibulum augue porttitor eu. Aliquam ut rhoncus ex. Nunc eget imperdiet nunc, convallis viverra felis. Aliquam sit amet feugiat lorem."
        />
        <Dropdown
          question="sécurité"
          answer="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse dapibus, felis eu tristique semper, ante est scelerisque dui, sit amet faucibus odio ligula quis velit. Curabitur vulputate enim sed massa pretium vulputate. Donec volutpat sed massa et pharetra. In posuere orci nulla, id vestibulum augue porttitor eu. Aliquam ut rhoncus ex. Nunc eget imperdiet nunc, convallis viverra felis. Aliquam sit amet feugiat lorem."
        />
      </div>
    </div>
  );
}

export default APropos;
