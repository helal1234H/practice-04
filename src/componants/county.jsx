import React, { use, useState, } from 'react';
import Countis from './countis';

const County = ({ countyFrechData }) => {
    const [visetedCounty, setVesetedCounty] = useState([]);
    const vesetedHendalar = (county) => {
        console.log('helal is clicked', county)
        const newViesetedCounty = [...visetedCounty, county];
        setVesetedCounty(newViesetedCounty)
    }
    const [addfalag, setAddfalag] = useState([])
    const addVisetedFlages = (county) => {
        const newaddflages = [...addfalag, county];
        setAddfalag(newaddflages)

    }

    const countisData = use(countyFrechData)
    const newContis = countisData.
        countries


    return (
        <div>


            <p className=" font-bold ">All county: {newContis.length}</p>

            <p>county count: {visetedCounty.length}

                <p>add county: {addfalag.length}</p>

                {
                    addfalag.map(flag => <img src={flag}></img>)
                }

                {
                    visetedCounty.map(county => <li> {county?.name.common}</li>)
                }

            </p>
            <div className='grid grid-cols-4'>
                {
                    newContis.map(county => <Countis county={county}
                        vesetedHendalar={vesetedHendalar}
                        addVisetedFlages={addVisetedFlages}

                    ></Countis>)

                }
            </div>



        </div>
    );
};

export default County;