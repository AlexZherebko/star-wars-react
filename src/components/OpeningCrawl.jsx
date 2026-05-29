import {baseUrl, openingCrawl} from "../utils/constants.js";
import {useEffect, useState} from "react";

const OpeningCrawl = () => {
    const [openingCrawl, setOpeningCrawl] = useState();


    useEffect(() => {

        // Используем формулу для генерации целого числа от 1 до 6
        const episode = Math.floor(Math.random() * 6) + 1;

        fetch(`${baseUrl}/v1/films/${episode}`)
            .then(res => res.json())

/**** эффект сработает после того как будут получены эти данные (setOpeningCrawl запускает повторный рендеринг компонента (обновление))**********************/

            .then(data => setOpeningCrawl(data.opening_crawl))

            /* обработка ошибок */
            .catch(()=>setOpeningCrawl('Error loading opening crawl'))
    }, []);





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