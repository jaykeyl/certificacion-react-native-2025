import { useState, useEffect } from "react";

export const Title = ({ name, title}) => {
    const [lastname, setLastname] = useState(); //como si fuera nulo

    //solo se ejecute la primera vez
    useEffect(()=> {
        setLastname('gonza');
    }, []);
    return (
        <>
            <div>
                Hola { name } {lastname} desde {title}
            </div>
        </>
    );
}



