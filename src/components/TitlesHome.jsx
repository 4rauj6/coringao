function TitlesHome() {
  const titlesData = [
    {
      img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.verdazzo.com.br%2Fwp-content%2Fuploads%2F2020%2F08%2F2020-paulista.png&f=1&nofb=1&ipt=ed37f4affb42c569bab3e5b595cfef7691a82bc44e8941c5e697cc72dbc26470&ipo=images",
      title: "Campeonato Paulista.",
      year: "1914, 1916, 1922-1924, 1928-1930, 1937-1939, 1941, 1951, 1952, 1977, 1979, 1982-1983, 1988, 1995, 1997, 1999, 2001, 2003, 2009, 2013, 2017-2019, 2025.",
    },
    {
      img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftmssl.akamaized.net%2Fimages%2Ferfolge%2Fverybigquad%2F262.png%3Flm%3D1466586549&f=1&nofb=1&ipt=7b7f0d8a88f7640867db7bf5c1896228b211faf36b980513fd63252c1484934d&ipo=images",
      title: "Campeonato Brasileiro.",
      year: "1990, 1998, 1999, 2005, 2011, 2015, 2017.",
    },
    {
      img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.lDIt4UTPXR7y4gbh833MmwHaRz%3Fr%3D0%26pid%3DApi&f=1&ipt=8226b9a6e308ec95ee900abba34dfe961fae138f5b5098b948e658c500ee9e58&ipo=images",
      title: "CONMEBOL Libertadores da América.",
      year: "2012",
    },
    {
      img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2Foriginals%2F44%2F6c%2F15%2F446c1550119e1ed322b880b71f699423.png&f=1&nofb=1&ipt=4946038609427f99207e17f253f51f92ce957be98d45cfdc0c7fa1eb70b846e6&ipo=images",
      title: "Mundial de clubes da FIFA",
      year: "2000, 2012",
    },
  ];

  return (
    <div className="flex flex-col justify-center items-center gap-5 p-15 py-10">
      {titlesData.map((titlesDisplay) => (
        <div
          className="flex flex-col md:flex md:flex-row bg-white rounded-xl w-65 p-5 lg:flex md:w-full lg:w-3xl xl:w-5xl min-h-60"
          key={titlesDisplay.title}
        >
          <img
            src={titlesDisplay.img}
            alt={titlesDisplay.title}
            className="object-contain w-40 self-center md:w-47 lg:w-45 xl:w-49"
          />
          <div className="flex flex-col justify-start gap-2 py-3 lg:flex-1">
            <span className="text-black text-2xl md:text-3xl lg:text-xl xl:text-4xl font-bebas">
              {titlesDisplay.title}
            </span>
            <hr className="w-full" />
            <span className="w-full text-[12px] md:text-[14px] lg:text-[15px] xl:text-[17px] lg:w-130 font-barlow">
              {titlesDisplay.year}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TitlesHome;
