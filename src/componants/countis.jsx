import React, { useState } from 'react';

const Countis = ({ county, vesetedHendalar, addVisetedFlages }) => {


    const [viseted, setVisetd] = useState(false)
    const Evenhandaler = () => {
        setVisetd(!viseted)
        vesetedHendalar(county)
    }


    return (
        <div className='mt-2.5'>


            <div className={`border-2 border-blue-500   p-3.5 rounded-3xl ${viseted && 'bg-amber-600'}`}>
                <p><img src={county?.flags.flags.png} alt={county?.flags.flags.alt} /></p>
                <h1>County name:  {county?.name.common} </h1>
                <p>Propotation: {county?.population.population}</p>
                <p>Area:{county?.area?.area} </p>
                <button onClick={Evenhandaler}>{viseted ? 'viseted' : "not viseted    "}</button>
                <button onClick={() => addVisetedFlages(county?.flags.flags.png)}>add veseted Flages</button>
            </div>


        </div>
    );
};

export default Countis;