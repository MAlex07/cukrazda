import { use, useEffect, useState, type SubmitEvent, } from "react";

function CakeList(){

    type Caketype = "chocolate" | "strawberry" | "drummer";

    interface ValidationError{
        messege: string[]
    }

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

    const [name, setName] = useState("")
    const [price, setPrice] = useState(0)
    const [meret, setMeret] = useState(0)
    const [fajta, setFajta] = useState<Caketype>("chocolate")
    const [lactoseFree, setLactoseFree] = useState(false)

    const [formError, setFormError] = useState("")
    const [formSucces, setFormSucces] = useState("")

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

    const adatFelvetel = async(e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        setFormError("")
        setFormSucces("")


        if(!name.trim()){
            setFormError("A sütemény neve kötelező");
            return
        }



        const newCake ={
            name: name.trim(),
            price: Number(price),
            meret: Number(meret),
            fajta,
            lactoseFree
        }

        try{
            const response = await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newCake)
            })

            if(response.status == 400){
                const hibauzenet: ValidationError = await response.json();
                throw new Error(hibauzenet.messege.join('; '))
            }
            else if(!response.ok){
                throw new Error("Hiba történt a sütemény mentésekor!") 
            }

            const savedCakes: Cake = await response.json()
            setCakes((elozo) => [...elozo, savedCakes])

            setName("")
            setPrice(0)
            setMeret(0)
            setFajta("chocolate")
            setLactoseFree(false)

        }catch(error){
            setError(error instanceof Error ? error.message: "Ismeretlen hiba történt!")
        }
    }
    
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
        <h2>Sütemények felvétele</h2>

        <form onSubmit={adatFelvetel}>
            <label htmlFor="name">Add meg a sütemény nevét:
                <br />
                <input type="text" name="name" id="name"
                value={name}
                onChange={(e) => setName(e.target.value)} />
            </label>
            <br />

            <label htmlFor="price">Add meg a sütemény árát:
                <br />
                <input type="number" name="price" id="price"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))} />
            </label>
            <br />
            
            <label htmlFor="meret">Add meg a sütemény méretét:
                <br />
                <input type="number" name="meret" id="meret"
                value={meret}
                onChange={(e) => setMeret(Number(e.target.value))} />
            </label>
            <br />

            <label htmlFor="fajta">Válassz az opciók közül
                <br />
                <select name="fajta" id="fajta" value={fajta} onChange={(e) => setFajta(e.target.value as Caketype)}>
                    <option value="chocolate">Csoki</option>
                    <option value="strawberry">Eper</option>
                    <option value="drummer">Dobos</option>
                </select>
            </label>
            <br />

            <label htmlFor="lactoseFree">
                Laktózmentes?
                <br />
                <input type="checkbox" name="lactoseFree" id="lactoseFree"  checked={lactoseFree} onChange={(e) => setLactoseFree(e.target.checked)}/>
            </label>
            <br />
            <button type="submit">Hozzáadás</button>
        </form>

        {formError && <p>{formError}</p>}
        {formSucces && <p>{formSucces}</p>}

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