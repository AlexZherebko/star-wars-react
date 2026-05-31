import {baseUrl} from "../utils/constants.js";
import {useEffect, useState} from "react";

/*просто так из sessionStorage информацию ("opening_crawl") нельзя засунуть в хук её нужно засунуть через функцию*/
const OpeningCrawl = () => {
    const [openingCrawl, setOpeningCrawl] = useState(() => sessionStorage.getItem("opening_crawl"));


    useEffect(() => {

        if (!openingCrawl) {
            // Используем формулу для генерации целого числа от 1 до 6
            const episode = Math.floor(Math.random() * 6) + 1;


            fetch(`${baseUrl}/v1/films/${episode}`)
                .then(res => res.json())

/**** эффект сработает после того как будут получены эти данные (setOpeningCrawl запускает повторный рендеринг компонента (обновление))**********************/
/****  Когда я получу данные Я хочу их не только в State положить но и в sassionStore **********************/
                .then(data => {
                    setOpeningCrawl(data.opening_crawl);
                    sessionStorage.setItem('opening_crawl', data.opening_crawl);
                })
                .catch(() => setOpeningCrawl('Error loading opening crawl'));

        }
    }, [openingCrawl]);




if (openingCrawl) {
    return (
        <p className="far-galaxy fs-2 lh-lg">{openingCrawl}</p>
    )
}else {
    return (
        <p className="far-galaxy fs-2 lh-lg">
            <span className={"spinner-border text-muted"}></span>
            <span className={"spinner-grow text-info"}>Loading...</span>
        </p>
    )
    }


}

export default OpeningCrawl;