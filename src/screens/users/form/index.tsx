import { useNavigate } from "react-router-dom"

export default function UserForm() {
    const navigation = useNavigate()

    const handleSubmit = () => {
        navigation('/')
    }

    return (<>
        <form>
            <div>
                <label htmlFor="id">Id</label>
                <input type="id" />
            </div>
            <div>
                <label htmlFor="nombre">Nombre</label>
                <input type="nombre" />
            </div>
            <div>
                <label htmlFor="email">Email</label>
                <input type="email" />
            </div>
            <button onClick={handleSubmit}>Enviar</button>
        </form>
    </>)
}