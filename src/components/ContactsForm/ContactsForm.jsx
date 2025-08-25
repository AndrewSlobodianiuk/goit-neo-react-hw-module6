import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addContact } from "../../redux/contactsSlice";
import styles from "./ContactsForm.module.css";

export default function ContactsForm() {
    const [name, setName] = useState("");
    const [number, setNumber] = useState("");
    const contacts = useSelector(state => state.contacts.items);
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        const alreadyExists = contacts.some(c => c.name.toLowerCase() === name.toLowerCase());
        if (alreadyExists) {
            alert("Такий контакт вже існує");
            return;
        }
        dispatch(addContact({ name, number }));
        setName("");
        setNumber("");
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <input
                className={styles.input}
                type="text"
                placeholder="Ім'я"
                value={name}
                onChange={e => setName(e.target.value)}
                required
            />
            <input
                className={styles.input}
                type="tel"
                placeholder="Номер"
                value={number}
                onChange={e => setNumber(e.target.value)}
                required
                pattern="^[0-9]+$"
                title="Номер повинен містити тільки цифри"

            />
            <button className={styles.button} type="submit">Додати</button>
        </form>
    );
}


