import { use, useState } from "react";

export const List = () => {

    const [item, setItem] = useState('');
    useState([
        { id: 1, name: "Apple" },
        { id: 2, name: "Banana" },
        { id: 3, name: "Grapes" }
    ])

    return (
        <>
            <ul>
                <li>Apple</li>
                <li>Banana</li>

            </ul>

        </>
    )
}



export default List
