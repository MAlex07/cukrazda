import { use, useEffect, useState } from "react";

function CakeList(){

    type Caketype = "chocolate" | "strawberry" | "drummer";

    interface Cake{
        id: number
        name: string
        price: number
        meret: number
        fajta: Caketype
        lactoseFree: Boolean
    }

    const API = "http://localhost:3000/cakes";

    const [cakes, setCakes] =useState<Cake[]>([])
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const adatLekeres = async () => {
            try{
                const response = await fetch(API);
                if(!response.ok){
                    throw new Error("Hiba történt az adatok lekérése során")
                }
                const data: Cake[] = await response.json()
                setCakes(data)
            }catch(error){
                setError(
                    error instanceof Error
                    ? error.message
                    : "Ismeretlen hiba"
                )
            } finally{
                setLoading(false)
            }
        }
        adatLekeres();
    }, []);
    
    if(error){
        return <>
            <p>{error}</p>
        </>
    }

    if(loading){
        return<>
            <p>Folyatban van az adatok letöltése...</p>
        </>
    }

    return<>
        <h2>Sütemények listája</h2>
        {
            cakes.length === 0 ? (
                <p>Nincs megjeleníthető torta</p>
            ):(cakes.map( (cake) => (
                <p>{cake.name}</p>
            ) ))
        }
    </>
}

export default CakeList;