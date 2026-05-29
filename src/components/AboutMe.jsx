import {useEffect, useState} from "react";
import {baseUrl} from "../utils/constants.js";

const AboutMe = () => {
    const [hero, setHero] = useState();


    useEffect(() => {

        // Используем формулу для генерации целого числа от 1 до 6
        const episode = Math.floor(Math.random() * 6) + 1;

        fetch(`${baseUrl}/v1/peoples/1`)
            .then(res => res.json())

            /**** эффект сработает после того как будут получены эти данные (setOpeningCrawl запускает повторный рендеринг компонента (обновление))**********************/

            .then(data => setHero({
                name:data.name,
                gender: data.gender,
                birthYear: data.birth_year,
                height:data.height,
                mass: data.mass,
                hairСolor:data.hair_color,
                eyeСolor:data.eye_color,
                skinСolor:data.skin_color

            }))


    }, []);




    return (
        <>{/* 2 !! знака переводят переменную в BOOLEAN */}
            {(!!hero) &&
                <div className='fs-5 lh-lg text-justify ms-5'>
                    <p><span className={'display-3'}>name:</span> {hero.name}</p>
                    <p><span className={'display-3'}>gender:</span> {hero.gender}</p>
                    <p><span className={'display-3'}>birth year:</span> {hero.birthYear}</p>
                    <p><span className={'display-3'}>height:</span> {hero.height}</p>
                    <p><span className={'display-3'}>mass:</span> {hero.mass}</p>
                    <p><span className={'display-3'}>hair color:</span> {hero.hairСolor}</p>
                    <p><span className={'display-3'}>eye color:</span> {hero.eyeСolor}</p>
                    <p><span className={'display-3'}>skin color:</span> {hero.skinСolor}</p>

                </div>
            }
        </>
    );
};

export default AboutMe;