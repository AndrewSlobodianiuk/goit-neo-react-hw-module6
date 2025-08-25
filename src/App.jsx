import ContactsForm from "./components/ContactsForm/ContactsForm";
import SearchBox from "./components/SearchBox/SearchBox";
import ContactList from "./components/ContactList/ContactList";

export default function App() {
    return (
        <div>
            <h1>Книга контактів</h1>
            <ContactsForm />
            <SearchBox />
            <ContactList />
        </div>
    );
}