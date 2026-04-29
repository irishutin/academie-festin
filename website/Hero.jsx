// Hero.jsx — full teal banner with photo + teal overlay; all text white
function Hero() {
  const data = window.ACADEMIE_DATA;
  return (
    <section className="hero">
      <div className="hero__photo" />
      <div className="hero__overlay" />
      <div className="container">
        <div className="hero__inner">
          <div>
            <span className="hero__pill">
              <i data-lucide="award" style={{width:14,height:14}}/> Certifié Qualiopi
            </span>
            <h1 style={{color:'#fff'}}>Se former, évoluer, <em className="accent accent--gold">accéder à l'emploi</em> dans la restauration</h1>
            <p className="lede" style={{color:'#fff',opacity:0.92}}>L'Académie Festin forme les professionnel·les de la restauration et accompagne les publics éloignés de l'emploi vers des parcours exigeants, humains et certifiants.</p>
            <div className="hero__btns">
              <a href="#/formations" className="btn btn--gold">Découvrir nos formations <i data-lucide="arrow-right" style={{width:16,height:16}}/></a>
              <a href="#/contact" className="btn btn--ghost-w">Nous contacter</a>
            </div>
          </div>
          <div className="hero__side">
            <div className="hero__qualiopi">
              <img src={data.brand.qualiopi} alt="Logo Qualiopi" className="hero__qualiopi-logo" onError={(e)=>{e.currentTarget.style.display='none';}}/>
              <div>
                <h4>Organisme certifié Qualiopi</h4>
                <p>Au titre des actions de formation</p>
              </div>
            </div>
            <div className="hero__stats">
              {data.stats.map((s, i) => (
                <div className="stat" key={i}>
                  <div className="stat__n">{s.value}<small>{s.unit}</small></div>
                  <div className="stat__l">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
