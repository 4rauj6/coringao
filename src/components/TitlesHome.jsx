function TitlesHome() {
  const titlesData = [
    {
      img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.verdazzo.com.br%2Fwp-content%2Fuploads%2F2020%2F08%2F2020-paulista.png&f=1&nofb=1&ipt=ed37f4affb42c569bab3e5b595cfef7691a82bc44e8941c5e697cc72dbc26470&ipo=images",
      title: "Campeonato Paulista.",
      year: "31x campeão.",
    },
    {
      img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftmssl.akamaized.net%2Fimages%2Ferfolge%2Fverybigquad%2F262.png%3Flm%3D1466586549&f=1&nofb=1&ipt=7b7f0d8a88f7640867db7bf5c1896228b211faf36b980513fd63252c1484934d&ipo=images",
      title: "Campeonato Brasileiro.",
      year: "1990, 1998, 1999, 2005, 2011, 2015, 2017.",
    },
    {
      img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.lDIt4UTPXR7y4gbh833MmwHaRz%3Fr%3D0%26pid%3DApi&f=1&ipt=8226b9a6e308ec95ee900abba34dfe961fae138f5b5098b948e658c500ee9e58&ipo=images",
      title: "Copa Libertadores.",
      year: "2012",
    },
    {
      img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2Foriginals%2F44%2F6c%2F15%2F446c1550119e1ed322b880b71f699423.png&f=1&nofb=1&ipt=cd94e23219cc0fc63581836219d94e92647a5c5481bf645d24a499d5841575b4&ipo=images",
      title: "Mundial de clubes FIFA",
      year: "2000, 2012",
    },
  ];

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 xl:gap-7 p-9 md:p-10 xl:p-15">
        {titlesData.map((titlesDisplay) => (
          <div
            key={titlesDisplay.title}
            className="bg-white flex flex-col rounded-lg overflow-hidden shadow-md md:w-base xl:w-sm"
          >
            <img
              src={titlesDisplay.img}
              alt={titlesDisplay.title}
              className="w-full h-55 object-contain p-5"
            />

            <div className="text-red-600 p-4 flex flex-col gap-2 flex-1">
              <span className="text-2xl font-bebas">{titlesDisplay.title}</span>

              <span className="text-[15px] text-gray-600">
                {titlesDisplay.year}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default TitlesHome;
