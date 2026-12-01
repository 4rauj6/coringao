function TitlesHome() {
  return (
    <div className="titles-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 xl:p-25 text-white">
      <div className="flex flex-col items-center justify-center gap-3">
        <img
          src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.verdazzo.com.br%2Fwp-content%2Fuploads%2F2020%2F08%2F2020-paulista.png&f=1&nofb=1&ipt=42a236fa1ae4374486c5bc91c86b17ec2a6c499810b6851019ef8bc13056b251&ipo=images"
          alt="trofeu paulista"
          className="rounded-md object-cover w-md max-w-55 md:max-w-65 xl:max-w-75 h-auto"
        />
        <span className="font-barlow text-lg md:text-2xl">
          Campeonato Paulista de Futebol
        </span>
        <span className="font-barlow max-w-65 md:max-w-75 lg:max-w-90 xl:max-w-100 text-sm ">
          1914, 1916, 1922, 1923, 1924, 1928, 1929, 1930, 1937, 1938, 1939,
          1941, 1951, 1952, 1954, 1977, 1979, 1982, 1983, 1988, 1995, 1997,
          1999, 2001, 2003, 2009, 2013, 2017, 2018, 2019, 2025
        </span>
      </div>
      <div className="flex flex-col items-center justify-center gap-3">
        <img
          src="https://www.diarioceleste.com.br/wp-content/uploads/2026/02/trofeu-brasileirao-campeonato-brasileiro-taca.png"
          alt="trofeu copa do brasil"
          className="rounded-md object-cover w-md max-w-55 md:max-w-65 xl:max-w-75 h-auto"
        />
        <span className="font-barlow text-lg md:text-2xl">
          Campeonato Brasileiro
        </span>
        <span className="font-barlow text-sm">
          1990, 1998, 1999, 2005, 2011, 2015, 2017
        </span>
      </div>
      <div className="flex flex-col items-center justify-center gap-3">
        <img
          src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2Foriginals%2F52%2F03%2F4a%2F52034ac5034493900cee71bdc673e746.png&f=1&nofb=1&ipt=835f2e0c24bf44fd8da94beaf2a51801adaf4715f4f198fa32a6319e84ca748a&ipo=images"
          alt="trofeu copa do brasil"
          className="rounded-md object-cover w-md max-w-55 md:max-w-65 lg:max-w-75 h-auto"
        />
        <span className="font-barlow text-lg md:text-2xl">Copa do Brasil</span>
        <span className="font-barlow text-sm">1995, 2002, 2009, 2025</span>
      </div>

      <div className="flex flex-col items-center justify-center gap-3">
        <img
          src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2Foriginals%2F44%2F07%2Faa%2F4407aadfa1e4fd636f11a64782fa758a.png&f=1&nofb=1&ipt=18e8f49ab21c965fd5bd36c2dee74f0a8471d868510654081a3cdfc15afa0241&ipo=images"
          alt="trofeu copa do brasil"
          className="rounded-md object-cover w-md max-w-55 md:max-w-65 lg:max-w-75 h-auto"
        />
        <span className="font-barlow text-lg md:text-2xl">
          Mundial de clubes FIFA
        </span>
        <span className="font-barlow text-sm">2000, 2012</span>
      </div>
    </div>
  );
}

export default TitlesHome;
