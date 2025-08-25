import { useSelector } from "react-redux";
import Contact from "../Contact/Contact";
import styles from "./ContactList.module.css";

export default function ContactList() {
    const contacts = useSelector(state => {
        const filter = state.filters.name.toLowerCase();
        return state.contacts.items.filter(c => c.name.toLowerCase().includes(filter));
    });

    return (
        <ul className={styles.list}>
            {contacts.map(contact => (
                <Contact key={contact.id} {...contact} />
            ))}
        </ul>
    );
}