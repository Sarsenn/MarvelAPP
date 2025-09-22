class MarvelService {
  _apiBase = "https://gateway.marvel.com:443/v1/public/";
  _apiKey = "apikey=9ed8ebdd1361b45b7a43871f00b71803";
  getResource = async (url) => {
    let res = await fetch(url);

    if (!res.ok) {
      throw new Error(`Coud not fetch ${url}, status: ${res.status} `);
    }
    return await res.json();
  };

  getAllCharaters = () => {
    return this.getResource(
      `${this._apiBase}characters?limit=9&offset=210&${this._apiKey}`
    );
  };

  getCharater = (id) => {
    return this.getResource(`${this._apiBase}${id}?${this._apiKey}`);
  };
}

export default MarvelService;
